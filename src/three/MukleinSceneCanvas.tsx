import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ChevronDown, ChevronUp, RotateCcw, Layers, ArrowUpRight } from 'lucide-react';
import { createProceduralTextures, ProceduralTextureSet } from './textures';
import {
  ARCHITECTURE_LAYERS,
  ArchitectureLayerKey,
  buildMukleinAssembly,
  MukleinAssembly,
} from './mukleinModel';
import { BrandMark } from '../components/BrandMark';

export type CameraPresetKey = 'plan' | 'build' | 'launch';
export type ThemeMode = 'light' | 'dark';

interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  explode: number;
  label: string;
}

const CAMERA_PRESETS: Record<CameraPresetKey, CameraPreset> = {
  plan: {
    position: [4.6, 3.1, 4.9],
    target: [0, 1.15, 0],
    explode: 0.15,
    label: '01. Plan',
  },
  build: {
    position: [3.9, 2.5, 4.4],
    target: [0, 1.35, 0],
    explode: 0.85,
    label: '02. Build',
  },
  launch: {
    position: [0.4, 4.2, 5.2],
    target: [0, 1.1, 0],
    explode: 0.0,
    label: '03. Launch',
  },
};

// Module-scoped reusable helpers (Zero GC in render loop)
const _raycaster = new THREE.Raycaster();
_raycaster.layers.set(1);
const _pointer = new THREE.Vector2();
const _targetCamPos = new THREE.Vector3();
const _targetOrbit = new THREE.Vector3();

let _cachedSoftwareGl: boolean | null = null;
function detectSoftwareWebGL(): boolean {
  if (_cachedSoftwareGl !== null) return _cachedSoftwareGl;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) {
      _cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    _cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return _cachedSoftwareGl;
  } catch {
    _cachedSoftwareGl = true;
    return true;
  }
}

interface MukleinSceneCanvasProps {
  theme: ThemeMode;
  activePreset: CameraPresetKey;
  active?: boolean;
  onPresetChange: (preset: CameraPresetKey) => void;
  onExploreServices: () => void;
}

export function MukleinSceneCanvas({
  theme,
  activePreset,
  active = true,
  onPresetChange,
  onExploreServices,
}: MukleinSceneCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [explodeAmount, setExplodeAmount] = useState<number>(CAMERA_PRESETS[activePreset].explode);
  const [selectedLayer, setSelectedLayer] = useState<ArchitectureLayerKey>('software');

  // Mutable refs read inside WebGL animation loop without tearing down canvas
  const explodeTargetRef = useRef<number>(CAMERA_PRESETS[activePreset].explode);
  const cameraTransitionRef = useRef<{
    active: boolean;
    pos: [number, number, number];
    target: [number, number, number];
  }>({
    active: false,
    pos: CAMERA_PRESETS[activePreset].position,
    target: CAMERA_PRESETS[activePreset].target,
  });
  const onSelectLayerRef = useRef<(layer: ArchitectureLayerKey) => void>(() => {});
  onSelectLayerRef.current = (layer) => setSelectedLayer(layer);

  const sceneHandlesRef = useRef<{
    scene: THREE.Scene;
    assembly: MukleinAssembly;
    textures: ProceduralTextureSet;
    hemiLight: THREE.HemisphereLight;
  } | null>(null);

  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  const activePropRef = useRef<boolean>(active);
  activePropRef.current = active;
  const resumeLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (active) {
      resumeLoopRef.current?.();
    }
  }, [active]);

  // Apply theme changes live to Three.js studio scene without recreating WebGL context
  useEffect(() => {
    const handles = sceneHandlesRef.current;
    if (!handles) return;
    const isDark = theme === 'dark';
    const bgHex = isDark ? 0x081624 : 0xeef4f8;

    handles.scene.background = new THREE.Color(bgHex);
    handles.scene.fog = new THREE.FogExp2(bgHex, isDark ? 0.055 : 0.042);
    handles.assembly.floorMat.map = isDark
      ? handles.textures.blueprintGridDark
      : handles.textures.blueprintGridLight;
    handles.assembly.floorMat.needsUpdate = true;
    handles.assembly.contactMat.opacity = isDark ? 0.72 : 0.42;
    handles.hemiLight.groundColor.setHex(isDark ? 0x091a2b : 0xcbd5e1);
  }, [theme]);

  // Sync preset changes into camera & exploded view targets
  useEffect(() => {
    const preset = CAMERA_PRESETS[activePreset];
    setExplodeAmount(preset.explode);
    explodeTargetRef.current = preset.explode;
    cameraTransitionRef.current = {
      active: true,
      pos: preset.position,
      target: preset.target,
    };
  }, [activePreset]);

  const handleExplodeSlider = (val: number) => {
    setExplodeAmount(val);
    explodeTargetRef.current = val;
  };

  const handleResetView = () => {
    const preset = CAMERA_PRESETS[activePreset];
    setExplodeAmount(preset.explode);
    explodeTargetRef.current = preset.explode;
    cameraTransitionRef.current = {
      active: true,
      pos: preset.position,
      target: preset.target,
    };
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const isDarkInit = themeRef.current === 'dark';
    const initBg = isDarkInit ? 0x081624 : 0xeef4f8;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initBg);
    scene.fog = new THREE.FogExp2(initBg, isDarkInit ? 0.055 : 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    const initPreset = CAMERA_PRESETS[activePreset];
    camera.position.set(...initPreset.position);

    // Mandatory studio environment map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(
      0xdbeafe,
      isDarkInit ? 0x091a2b : 0xcbd5e1,
      0.85
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.1);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5eead4, 1.35);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 2.6, 5, 3);
      softbox.position.set(0, 5.5, 3.5);
      softbox.lookAt(0, 1.1, 0);
      scene.add(softbox);
    }

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    let needsStaticRedraw = false;
    const textures = createProceduralTextures(maxAnisotropy, () => {
      needsStaticRedraw = true;
    });

    const assembly = buildMukleinAssembly(textures, isSoftwareGl);
    assembly.floorMat.map = isDarkInit
      ? textures.blueprintGridDark
      : textures.blueprintGridLight;
    assembly.contactMat.opacity = isDarkInit ? 0.72 : 0.42;
    scene.add(assembly.root);

    sceneHandlesRef.current = { scene, assembly, textures, hemiLight };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.6;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.55;
    controls.update();

    const onControlStart = () => {
      cameraTransitionRef.current.active = false;
      controls.autoRotate = false;
    };
    controls.addEventListener('start', onControlStart);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for layer hover & click inspection
    let lastHoverCheck = 0;
    const updatePointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      updatePointer(event);
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(assembly.clickTargets, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    const onPointerClick = (event: PointerEvent) => {
      updatePointer(event);
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(assembly.clickTargets, false);
      if (hits.length > 0) {
        const key = hits[0].object.userData.layerKey as ArchitectureLayerKey | undefined;
        if (key) {
          onSelectLayerRef.current(key);
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onPointerClick);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let resizeRafId = 0;
    const handleResize = () => {
      if (resizeRafId) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        if (!container || disposed) return;
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        needsStaticRedraw = true;
      });
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let disposed = false;
    let inViewport = true;
    let loopRunning = false;
    let frameId = 0;
    let currentExplode = explodeTargetRef.current;
    const clock = new THREE.Clock();

    function shouldAnimate(): boolean {
      return !disposed && inViewport && !document.hidden && activePropRef.current;
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed || !shouldAnimate()) {
          gl.deleteSync(sync);
          loopRunning = false;
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (!shouldAnimate()) {
        loopRunning = false;
        return;
      }
      loopRunning = true;
      const delta = Math.min(clock.getDelta(), 0.05);

      const targetExplode = explodeTargetRef.current;
      if (Math.abs(currentExplode - targetExplode) > 0.001 || needsStaticRedraw) {
        currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 7, delta);
        assembly.layers.forEach((layer) => {
          layer.group.position.y = layer.baseY + layer.explodeOffset * currentExplode;
        });
        needsStaticRedraw = false;
      }

      if (cameraTransitionRef.current.active) {
        _targetCamPos.set(...cameraTransitionRef.current.pos);
        _targetOrbit.set(...cameraTransitionRef.current.target);

        const dampFactor = 1 - Math.exp(-6 * delta);
        camera.position.lerp(_targetCamPos, dampFactor);
        controls.target.lerp(_targetOrbit, dampFactor);

        if (
          camera.position.distanceTo(_targetCamPos) < 0.03 &&
          controls.target.distanceTo(_targetOrbit) < 0.03
        ) {
          camera.position.copy(_targetCamPos);
          controls.target.copy(_targetOrbit);
          cameraTransitionRef.current.active = false;
        }
      }

      if (!prefersReducedMotion) {
        assembly.orbitalGroup.rotation.y += delta * 0.38;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const startOrResumeLoop = () => {
      if (!loopRunning && shouldAnimate()) {
        clock.getDelta();
        loopRunning = true;
        tick();
      }
    };
    resumeLoopRef.current = startOrResumeLoop;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries.some((entry) => entry.isIntersecting);
        if (inViewport) {
          startOrResumeLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (!document.hidden) {
        startOrResumeLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startOrResumeLoop();

    return () => {
      disposed = true;
      loopRunning = false;
      resumeLoopRef.current = null;
      sceneHandlesRef.current = null;
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRafId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onPointerClick);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      assembly.dispose();
      textures.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activeLayerMeta = ARCHITECTURE_LAYERS[selectedLayer];

  return (
    <div className="relative w-full h-[480px] sm:h-[520px] lg:h-[560px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/70 bg-[#eef4f8] dark:bg-[#081624] select-none">
      {/* Isolated WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-full"
        aria-label="Interactive 3D Muklein Digital Architecture model"
      />

      {/* Fallback when WebGL is unavailable or context lost */}
      {(webglFailed || contextLost) && (
        <div className="absolute inset-0 bg-[#eef4f8] dark:bg-[#081624] flex flex-col items-center justify-center p-8 text-center">
          <BrandMark className="w-28 h-28 mb-4 ring-2 ring-[#14b8a6]/40" />
          <div className="font-display text-lg font-bold text-[#0f2942] dark:text-white">
            Muklein Digital Architecture
          </div>
          <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 max-w-xs">
            Interactive 3D preview is suspended on this device. Explore our services and initiatives below.
          </p>
        </div>
      )}

      {/* Top-Left Minimal Spec Readout (no backdrop-blur over WebGL) */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-4 pointer-events-none">
        <div className="bg-white/95 dark:bg-[#091a2b]/92 border border-slate-200 dark:border-white/10 rounded-lg px-3.5 py-2 pointer-events-auto shadow-sm">
          <div className="text-[11px] font-bold tracking-[0.06em] text-[#0f766e] dark:text-[#5eead4] uppercase tabular-nums">
            Layer {activeLayerMeta.number} · Drag to Orbit
          </div>
          <div className="text-sm font-display font-bold text-[#0f2942] dark:text-white leading-snug">
            {activeLayerMeta.title}
          </div>
        </div>

        <button
          type="button"
          onClick={onExploreServices}
          className="pointer-events-auto hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#091a2b]/92 border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#0f2942] dark:text-white hover:bg-slate-50 dark:hover:bg-[#0f2942] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
        >
          <span>View Scope</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4]" aria-hidden="true" />
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion, no backdrop-blur) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(94%,640px)] flex flex-col items-center z-10">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          aria-expanded={!dockCollapsed}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-white/95 dark:bg-[#091a2b]/95 border border-b-0 border-slate-200 dark:border-white/15 text-[11px] font-semibold text-[#475569] dark:text-slate-200 hover:text-[#0f2942] dark:hover:text-white cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Show 3D Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full bg-white/95 dark:bg-[#091a2b]/95 border border-slate-200 dark:border-white/15 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            {/* Stage / Camera Preset Selector */}
            <div
              role="tablist"
              aria-label="3D Studio stages"
              className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-lg"
            >
              {(['plan', 'build', 'launch'] as CameraPresetKey[]).map((key) => {
                const selected = activePreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onPresetChange(key)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#0f2942] text-white dark:bg-[#14b8a6] dark:text-[#042f2e]'
                        : 'text-[#475569] dark:text-slate-300 hover:text-[#0f2942] dark:hover:text-white'
                    }`}
                  >
                    {CAMERA_PRESETS[key].label}
                  </button>
                );
              })}
            </div>

            {/* Exploded View Slider */}
            <label className="flex items-center gap-2 text-xs text-[#0f2942] dark:text-slate-200 font-medium">
              <Layers className="w-3.5 h-3.5 text-[#0f766e] dark:text-[#5eead4] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Explode</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={explodeAmount}
                onChange={(e) => handleExplodeSlider(parseFloat(e.target.value))}
                aria-label="Explode 3D architecture layers"
                className="w-20 sm:w-24 accent-[#0d9488] dark:accent-[#14b8a6] cursor-pointer"
              />
            </label>

            {/* Reset View */}
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset 3D camera view"
              className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-xs font-semibold text-[#0f2942] dark:text-white hover:bg-slate-200 dark:hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
