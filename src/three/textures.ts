import * as THREE from 'three';
import { LOGO_SRC } from '../components/BrandMark';

export interface ProceduralTextureSet {
  blueprintGridDark: THREE.CanvasTexture;
  blueprintGridLight: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  circuitTrace: THREE.CanvasTexture;
  brushedMetal: THREE.CanvasTexture;
  emblemSeal: THREE.CanvasTexture;
  dispose: () => void;
}

function makeGridTexture(
  bgHex: string,
  minorStroke: string,
  majorStroke: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = minorStroke;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  ctx.strokeStyle = majorStroke;
  ctx.lineWidth = 1.5;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createProceduralTextures(
  maxAnisotropy: number,
  onEmblemReady?: () => void
): ProceduralTextureSet {
  // 1. Dark & Light Architectural Blueprint Grid Textures (sRGB)
  const blueprintGridDark = makeGridTexture(
    '#081624',
    'rgba(20, 184, 166, 0.12)',
    'rgba(94, 234, 212, 0.24)',
    maxAnisotropy
  );
  const blueprintGridLight = makeGridTexture(
    '#eef4f8',
    'rgba(15, 41, 66, 0.08)',
    'rgba(13, 148, 136, 0.22)',
    maxAnisotropy
  );

  // 2. Soft Radial Contact Shadow Texture
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sCtx = shadowCanvas.getContext('2d')!;
  const radial = sCtx.createRadialGradient(128, 128, 10, 128, 128, 124);
  radial.addColorStop(0, 'rgba(2, 6, 15, 0.85)');
  radial.addColorStop(0.55, 'rgba(2, 6, 15, 0.35)');
  radial.addColorStop(1, 'rgba(2, 6, 15, 0)');
  sCtx.fillStyle = radial;
  sCtx.fillRect(0, 0, 256, 256);

  const contactShadow = new THREE.CanvasTexture(shadowCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  // 3. Circuit Trace Texture for Software Layer (sRGB)
  const circuitCanvas = document.createElement('canvas');
  circuitCanvas.width = 512;
  circuitCanvas.height = 512;
  const cCtx = circuitCanvas.getContext('2d')!;
  cCtx.fillStyle = '#0c233a';
  cCtx.fillRect(0, 0, 512, 512);

  cCtx.strokeStyle = 'rgba(20, 184, 166, 0.55)';
  cCtx.lineWidth = 2;
  for (let r = 48; r <= 220; r += 36) {
    cCtx.beginPath();
    cCtx.arc(256, 256, r, 0, Math.PI * 2);
    cCtx.stroke();
  }

  for (let a = 0; a < 12; a++) {
    const angle = (a / 12) * Math.PI * 2;
    const x1 = 256 + Math.cos(angle) * 52;
    const y1 = 256 + Math.sin(angle) * 52;
    const x2 = 256 + Math.cos(angle) * 230;
    const y2 = 256 + Math.sin(angle) * 230;
    cCtx.beginPath();
    cCtx.moveTo(x1, y1);
    cCtx.lineTo(x2, y2);
    cCtx.stroke();

    cCtx.fillStyle = '#5eead4';
    cCtx.beginPath();
    cCtx.arc(x2, y2, 4, 0, Math.PI * 2);
    cCtx.fill();
  }

  const circuitTrace = new THREE.CanvasTexture(circuitCanvas);
  circuitTrace.colorSpace = THREE.SRGBColorSpace;
  circuitTrace.anisotropy = maxAnisotropy;

  // 4. Linear Roughness / Brushed Metal Grain Texture (NoColorSpace)
  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = 256;
  metalCanvas.height = 256;
  const mCtx = metalCanvas.getContext('2d')!;
  mCtx.fillStyle = '#909090';
  mCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const shade = 120 + Math.floor(Math.sin(y * 0.7) * 22 + (y % 5) * 6);
    mCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    mCtx.fillRect(0, y, 256, 1);
  }
  const brushedMetal = new THREE.CanvasTexture(metalCanvas);
  brushedMetal.wrapS = THREE.RepeatWrapping;
  brushedMetal.wrapT = THREE.RepeatWrapping;
  brushedMetal.repeat.set(2, 2);

  // 5. Muklein Emblem Seal Texture (starts procedural, upgrades with local emblem)
  const emblemCanvas = document.createElement('canvas');
  emblemCanvas.width = 512;
  emblemCanvas.height = 512;
  const eCtx = emblemCanvas.getContext('2d')!;
  eCtx.fillStyle = '#091a2b';
  eCtx.fillRect(0, 0, 512, 512);
  eCtx.strokeStyle = '#14b8a6';
  eCtx.lineWidth = 10;
  eCtx.beginPath();
  eCtx.arc(256, 256, 224, 0, Math.PI * 2);
  eCtx.stroke();
  eCtx.fillStyle = '#ffffff';
  eCtx.font = '800 130px Manrope, sans-serif';
  eCtx.textAlign = 'center';
  eCtx.textBaseline = 'middle';
  eCtx.fillText('MK', 256, 250);
  eCtx.fillStyle = '#5eead4';
  eCtx.font = '700 26px Manrope, sans-serif';
  eCtx.fillText('MUKLEIN LABS', 256, 350);

  const emblemSeal = new THREE.CanvasTexture(emblemCanvas);
  emblemSeal.colorSpace = THREE.SRGBColorSpace;
  emblemSeal.anisotropy = maxAnisotropy;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    eCtx.clearRect(0, 0, 512, 512);
    eCtx.save();
    eCtx.beginPath();
    eCtx.arc(256, 256, 250, 0, Math.PI * 2);
    eCtx.clip();
    eCtx.drawImage(img, 0, 0, 512, 512);
    eCtx.restore();
    emblemSeal.needsUpdate = true;
    onEmblemReady?.();
  };
  img.src = LOGO_SRC;

  return {
    blueprintGridDark,
    blueprintGridLight,
    contactShadow,
    circuitTrace,
    brushedMetal,
    emblemSeal,
    dispose: () => {
      blueprintGridDark.dispose();
      blueprintGridLight.dispose();
      contactShadow.dispose();
      circuitTrace.dispose();
      brushedMetal.dispose();
      emblemSeal.dispose();
    },
  };
}
