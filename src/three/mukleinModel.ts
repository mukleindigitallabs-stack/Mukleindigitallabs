import * as THREE from 'three';
import { ProceduralTextureSet } from './textures';

export type ArchitectureLayerKey = 'software' | 'systems' | 'automation' | 'cloud';

export interface LayerMeta {
  key: ArchitectureLayerKey;
  number: string;
  title: string;
  summary: string;
}

export const ARCHITECTURE_LAYERS: Record<
  ArchitectureLayerKey,
  Omit<LayerMeta, 'key'>
> = {
  software: {
    number: '01',
    title: 'Custom Software & Apps',
    summary: 'Web, mobile, desktop, and custom software tailored to real workflows.',
  },
  systems: {
    number: '02',
    title: 'Business Systems Matrix',
    summary: 'Inventory, school management, CRM, and daily operational reporting.',
  },
  automation: {
    number: '03',
    title: 'AI & Practical Automation',
    summary: 'WhatsApp auto-replies, Telegram bots, and trading Expert Advisors.',
  },
  cloud: {
    number: '04',
    title: 'Cloud & IT Infrastructure',
    summary: 'Managed hosting, databases, networking, and system maintenance.',
  },
};

export interface MukleinAssembly {
  root: THREE.Group;
  layers: {
    key: ArchitectureLayerKey;
    group: THREE.Group;
    baseY: number;
    explodeOffset: number;
  }[];
  orbitalGroup: THREE.Group;
  floorMat: THREE.MeshStandardMaterial;
  contactMat: THREE.MeshBasicMaterial;
  clickTargets: THREE.Object3D[];
  dispose: () => void;
}

function createOctagonShape(radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const sides = 8;
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

export function buildMukleinAssembly(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean
): MukleinAssembly {
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();
  const clickTargets: THREE.Object3D[] = [];

  // Shared PBR Materials with deliberate roughness/metalness contrast
  const obsidianChassisMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x0f253a,
      metalness: 0.78,
      roughness: 0.32,
      roughnessMap: textures.brushedMetal,
    })
  );

  const titaniumTrimMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.94,
      roughness: 0.16,
      anisotropy: 0.75,
      roughnessMap: textures.brushedMetal,
    })
  );

  const tealAccentMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      emissive: 0x0d9488,
      emissiveIntensity: 0.35,
      metalness: 0.45,
      roughness: 0.25,
    })
  );

  const slateBladeMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      metalness: 0.85,
      roughness: 0.24,
    })
  );

  const circuitPlateMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.circuitTrace,
      metalness: 0.35,
      roughness: 0.42,
    })
  );

  const emblemDiscMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.emblemSeal,
      metalness: 0.25,
      roughness: 0.35,
    })
  );

  const glassCrownMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x99f6e4,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.75,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 0.92,
      ior: 1.48,
      thickness: 0.6,
      clearcoat: 1.0,
      depthWrite: false,
    })
  );

  // Ground Blueprint Plane & Contact Shadow (y = 0 and y = 0.02 to prevent Z-fighting)
  const floorGeo = track(new THREE.CircleGeometry(9, 64));
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.blueprintGridDark,
      roughness: 0.88,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    })
  );
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.receiveShadow = true;
  floorMesh.position.y = 0;
  root.add(floorMesh);

  const contactGeo = track(new THREE.PlaneGeometry(5.6, 5.6));
  contactGeo.rotateX(-Math.PI / 2);
  const contactMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    })
  );
  const contactMesh = new THREE.Mesh(contactGeo, contactMat);
  contactMesh.position.y = 0.02;
  root.add(contactMesh);

  // 1. Primary Silhouette: Architectural Plinth Base (grounded at y = 0.02)
  const plinthShape = createOctagonShape(2.1);
  const plinthGeo = track(
    new THREE.ExtrudeGeometry(plinthShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 3,
    })
  );
  plinthGeo.rotateX(Math.PI / 2);
  const plinthMesh = new THREE.Mesh(plinthGeo, obsidianChassisMat);
  plinthMesh.position.y = 0.28;
  plinthMesh.castShadow = true;
  plinthMesh.receiveShadow = true;
  root.add(plinthMesh);

  const collarGeo = track(new THREE.TorusGeometry(1.75, 0.045, 16, 64));
  collarGeo.rotateX(Math.PI / 2);
  const collarMesh = new THREE.Mesh(collarGeo, titaniumTrimMat);
  collarMesh.position.y = 0.34;
  root.add(collarMesh);

  // Layer 1: Custom Software & Apps Wafer
  const softwareGroup = new THREE.Group();
  softwareGroup.position.y = 0.56;
  const waferGeo = track(new THREE.CylinderGeometry(1.52, 1.58, 0.14, 48));
  const waferMesh = new THREE.Mesh(waferGeo, circuitPlateMat);
  waferMesh.castShadow = true;
  waferMesh.receiveShadow = true;
  softwareGroup.add(waferMesh);

  // Instanced micro-pins around the software wafer (> 20 items -> InstancedMesh)
  const pinCount = 24;
  const pinGeo = track(new THREE.CylinderGeometry(0.032, 0.032, 0.16, 10));
  const pinInstanced = new THREE.InstancedMesh(pinGeo, titaniumTrimMat, pinCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < pinCount; i++) {
    const angle = (i / pinCount) * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 1.42, 0.06, Math.sin(angle) * 1.42);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    pinInstanced.setMatrixAt(i, dummy.matrix);
  }
  pinInstanced.instanceMatrix.needsUpdate = true;
  pinInstanced.computeBoundingSphere();
  softwareGroup.add(pinInstanced);

  const softwareProxy = createClickProxy(1.65, 0.3, 'software', track);
  softwareGroup.add(softwareProxy);
  clickTargets.push(softwareProxy);
  root.add(softwareGroup);

  // Layer 2: Business Systems Matrix (Radial Server/Workflow Blades)
  const systemsGroup = new THREE.Group();
  systemsGroup.position.y = 0.94;

  const coreHubGeo = track(new THREE.CylinderGeometry(0.55, 0.62, 0.32, 32));
  const coreHubMesh = new THREE.Mesh(coreHubGeo, obsidianChassisMat);
  coreHubMesh.castShadow = true;
  systemsGroup.add(coreHubMesh);

  const bladeCount = 8;
  const bladeGeo = track(new THREE.BoxGeometry(0.58, 0.26, 0.09));
  const bladeInstanced = new THREE.InstancedMesh(bladeGeo, slateBladeMat, bladeCount);
  for (let i = 0; i < bladeCount; i++) {
    const angle = (i / bladeCount) * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 0.98, 0, Math.sin(angle) * 0.98);
    dummy.rotation.set(0, -angle, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    bladeInstanced.setMatrixAt(i, dummy.matrix);
  }
  bladeInstanced.instanceMatrix.needsUpdate = true;
  bladeInstanced.castShadow = true;
  bladeInstanced.computeBoundingSphere();
  systemsGroup.add(bladeInstanced);

  // Central Emblem Medallion seated cleanly atop the Systems Core
  const sealBezelGeo = track(new THREE.CylinderGeometry(0.54, 0.56, 0.06, 48));
  const sealBezelMesh = new THREE.Mesh(sealBezelGeo, titaniumTrimMat);
  sealBezelMesh.position.y = 0.19;
  systemsGroup.add(sealBezelMesh);

  const sealFaceGeo = track(new THREE.CircleGeometry(0.5, 48));
  sealFaceGeo.rotateX(-Math.PI / 2);
  const sealFaceMesh = new THREE.Mesh(sealFaceGeo, emblemDiscMat);
  sealFaceMesh.position.y = 0.225;
  systemsGroup.add(sealFaceMesh);

  const systemsProxy = createClickProxy(1.4, 0.38, 'systems', track);
  systemsGroup.add(systemsProxy);
  clickTargets.push(systemsProxy);
  root.add(systemsGroup);

  // Layer 3: AI & Automation Gyroscope Ring + Orbital Signal Nodes
  const automationGroup = new THREE.Group();
  automationGroup.position.y = 1.48;

  const orbitalGroup = new THREE.Group();
  const gyroRingGeo = track(new THREE.TorusGeometry(1.18, 0.042, 16, 72));
  gyroRingGeo.rotateX(Math.PI / 2);
  const gyroRingMesh = new THREE.Mesh(gyroRingGeo, tealAccentMat);
  orbitalGroup.add(gyroRingMesh);

  const innerRingGeo = track(new THREE.TorusGeometry(0.84, 0.025, 14, 64));
  innerRingGeo.rotateX(Math.PI / 2 + 0.28);
  const innerRingMesh = new THREE.Mesh(innerRingGeo, titaniumTrimMat);
  orbitalGroup.add(innerRingMesh);

  const nodeGeo = track(new THREE.OctahedronGeometry(0.085, 0));
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    const node = new THREE.Mesh(nodeGeo, titaniumTrimMat);
    node.position.set(Math.cos(angle) * 1.18, 0, Math.sin(angle) * 1.18);
    orbitalGroup.add(node);
  }
  automationGroup.add(orbitalGroup);

  const automationProxy = createClickProxy(1.3, 0.35, 'automation', track);
  automationGroup.add(automationProxy);
  clickTargets.push(automationProxy);
  root.add(automationGroup);

  // Layer 4: Cloud & IT Infrastructure Crown
  const cloudGroup = new THREE.Group();
  cloudGroup.position.y = 1.96;

  const crownRingGeo = track(new THREE.TorusGeometry(0.72, 0.036, 14, 56));
  crownRingGeo.rotateX(Math.PI / 2);
  const crownRingMesh = new THREE.Mesh(crownRingGeo, titaniumTrimMat);
  cloudGroup.add(crownRingMesh);

  const domeGeo = track(new THREE.SphereGeometry(0.68, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.45));
  const domeMesh = new THREE.Mesh(domeGeo, glassCrownMat);
  domeMesh.renderOrder = 2;
  cloudGroup.add(domeMesh);

  const spireGeo = track(new THREE.ConeGeometry(0.11, 0.32, 6));
  const spireMesh = new THREE.Mesh(spireGeo, tealAccentMat);
  spireMesh.position.y = 0.82;
  cloudGroup.add(spireMesh);

  const cloudProxy = createClickProxy(0.95, 0.85, 'cloud', track);
  cloudProxy.position.y = 0.35;
  cloudGroup.add(cloudProxy);
  clickTargets.push(cloudProxy);
  root.add(cloudGroup);

  return {
    root,
    layers: [
      { key: 'software', group: softwareGroup, baseY: 0.56, explodeOffset: 0.0 },
      { key: 'systems', group: systemsGroup, baseY: 0.94, explodeOffset: 0.42 },
      { key: 'automation', group: automationGroup, baseY: 1.48, explodeOffset: 0.92 },
      { key: 'cloud', group: cloudGroup, baseY: 1.96, explodeOffset: 1.42 },
    ],
    orbitalGroup,
    floorMat,
    contactMat,
    clickTargets,
    dispose: () => {
      disposables.forEach((item) => item.dispose());
    },
  };
}

function createClickProxy(
  radius: number,
  height: number,
  layerKey: ArchitectureLayerKey,
  track: <T extends { dispose: () => void }>(item: T) => T
): THREE.Mesh {
  const geo = track(new THREE.CylinderGeometry(radius, radius, height, 12));
  const mat = track(new THREE.MeshBasicMaterial({ visible: false }));
  const proxy = new THREE.Mesh(geo, mat);
  proxy.layers.set(1);
  proxy.userData.layerKey = layerKey;
  return proxy;
}
