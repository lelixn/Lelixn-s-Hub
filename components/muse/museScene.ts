import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export interface MuseController {
  triggerRepulsor: (options?: { focusViewer?: boolean }) => void;
  setTheme: (theme: "dark" | "light") => void;
  setVisible: (visible: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setPointerTracking: (enabled: boolean) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

interface VoxelSpec {
  x: number;
  y: number;
  z: number;
  sx?: number;
  sy?: number;
  sz?: number;
  mat: keyof PaletteMaterials;
}

interface PaletteMaterials {
  red: THREE.MeshStandardMaterial;
  darkRed: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  darkGold: THREE.MeshStandardMaterial;
  gunmetal: THREE.MeshStandardMaterial;
  arcGlow: THREE.MeshStandardMaterial;
  eyeGlow: THREE.MeshStandardMaterial;
}

const MAX_YAW = THREE.MathUtils.degToRad(24);
const MAX_PITCH = THREE.MathUtils.degToRad(12);
const REPULSOR_DURATION = 1.32;
const INITIAL_IDLE_DELAY = 3.2;

export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function createGlowSpriteTexture(
  innerHex = "rgba(224, 246, 255, 1)",
  midHex = "rgba(56, 189, 248, 0.55)",
): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      2,
      size / 2,
      size / 2,
      size / 2,
    );
    g.addColorStop(0, innerHex);
    g.addColorStop(0.24, midHex);
    g.addColorStop(0.58, "rgba(14, 165, 233, 0.14)");
    g.addColorStop(1, "rgba(14, 165, 233, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      6,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, "rgba(0, 0, 0, 0.45)");
    grad.addColorStop(0.55, "rgba(0, 0, 0, 0.18)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createVoxelGroup(
  specs: VoxelSpec[],
  unit: number,
  mats: PaletteMaterials,
  geometry: THREE.BufferGeometry,
): THREE.Group {
  const group = new THREE.Group();
  for (let i = 0; i < specs.length; i++) {
    const s = specs[i];
    const mesh = new THREE.Mesh(geometry, mats[s.mat]);
    mesh.position.set(s.x * unit, s.y * unit, s.z * unit);
    mesh.scale.set(s.sx ?? 1, s.sy ?? 1, s.sz ?? 1);
    group.add(mesh);
  }
  return group;
}

export function mountMuseScene(
  container: HTMLElement,
  initialTheme: "dark" | "light",
  options?: {
    reducedMotion?: boolean;
    pointerTracking?: boolean;
    onRepulsorState?: (active: boolean) => void;
  },
): MuseController {
  const initialW = Math.max(container.clientWidth, 160);
  const initialH = Math.max(container.clientHeight, 180);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(29, initialW / initialH, 0.1, 30);
  camera.position.set(0.32, 0.16, 4.15);
  camera.lookAt(0.08, -0.11, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initialW, initialH);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.pointerEvents = "none";

  container.appendChild(renderer.domElement);

  const glowTexture = createGlowSpriteTexture();
  const shadowTexture = createContactShadowTexture();

  // Collectible Mark LXXXV metallic-matte armor palette
  const mats: PaletteMaterials = {
    red: new THREE.MeshStandardMaterial({
      color: 0xa61d24,
      roughness: 0.32,
      metalness: 0.42,
    }),
    darkRed: new THREE.MeshStandardMaterial({
      color: 0x6f1116,
      roughness: 0.38,
      metalness: 0.38,
    }),
    gold: new THREE.MeshStandardMaterial({
      color: 0xdba83e,
      roughness: 0.28,
      metalness: 0.62,
    }),
    darkGold: new THREE.MeshStandardMaterial({
      color: 0xa97d26,
      roughness: 0.34,
      metalness: 0.56,
    }),
    gunmetal: new THREE.MeshStandardMaterial({
      color: 0x262c34,
      roughness: 0.48,
      metalness: 0.55,
    }),
    arcGlow: new THREE.MeshStandardMaterial({
      color: 0xe0f7ff,
      emissive: 0x38bdf8,
      emissiveIntensity: initialTheme === "dark" ? 1.5 : 1.05,
      roughness: 0.15,
      metalness: 0.1,
    }),
    eyeGlow: new THREE.MeshStandardMaterial({
      color: 0xe6f8ff,
      emissive: 0x7dd3fc,
      emissiveIntensity: initialTheme === "dark" ? 1.3 : 0.9,
      roughness: 0.16,
      metalness: 0.1,
    }),
  };

  // Shared rounded voxel geometry for premium figurine bevels
  const v = 0.088;
  const voxelGeo = new RoundedBoxGeometry(v * 0.97, v * 0.97, v * 0.97, 2, v * 0.11);

  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    opacity: initialTheme === "dark" ? 0.72 : 0.38,
    depthWrite: false,
  });

  // Soft neutral studio lighting (blue comes strictly from arc reactor & repulsor)
  const hemiLight = new THREE.HemisphereLight(
    0xf4f6f9,
    0x1d2024,
    initialTheme === "dark" ? 1.15 : 1.55,
  );
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(
    0xfffaf0,
    initialTheme === "dark" ? 2.2 : 2.35,
  );
  keyLight.position.set(2.4, 3.8, 3.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(
    0xe6ebf2,
    initialTheme === "dark" ? 0.9 : 1.25,
  );
  fillLight.position.set(-3.0, 1.5, 2.4);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(
    0xf5f7fa,
    initialTheme === "dark" ? 0.85 : 0.6,
  );
  rimLight.position.set(-2.0, 2.4, -2.8);
  scene.add(rimLight);

  const backRightLight = new THREE.DirectionalLight(
    0x93c5fd,
    initialTheme === "dark" ? 0.48 : 0.25,
  );
  backRightLight.position.set(2.6, 1.2, -1.8);
  scene.add(backRightLight);

  // Subtle cyan glow emitted from chest arc reactor onto nearby armor
  const arcLight = new THREE.PointLight(0x38bdf8, initialTheme === "dark" ? 0.55 : 0.3, 1.6, 2);
  arcLight.position.set(0, 0.08, 0.46);
  scene.add(arcLight);

  // Root group (slightly angled 3/4 toward viewer so left-hand repulsor reads crisply)
  const root = new THREE.Group();
  root.position.set(0.02, -0.08, 0);
  root.rotation.y = -0.14;
  scene.add(root);

  // Contact shadow disc
  const shadowGeo = new THREE.PlaneGeometry(1.5, 0.82);
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.set(0.02, -0.94, 0);
  scene.add(shadowMesh);

  const figure = new THREE.Group();
  root.add(figure);

  // ---- LEGS & PELVIS (voxel collectible stance) ----
  const legsSpecs: VoxelSpec[] = [
    // Right foot & boot (x < 0)
    { x: -1.45, y: -9.1, z: 0.25, sx: 1.85, sy: 0.9, sz: 2.35, mat: "red" },
    { x: -1.45, y: -8.35, z: 0.15, sx: 1.75, sy: 0.72, sz: 1.95, mat: "darkRed" },
    { x: -1.45, y: -8.32, z: 1.05, sx: 1.3, sy: 0.38, sz: 0.36, mat: "gold" },
    // Right shin & knee
    { x: -1.45, y: -7.1, z: 0, sx: 1.65, sy: 1.75, sz: 1.65, mat: "red" },
    { x: -1.45, y: -6.15, z: 0.85, sx: 1.25, sy: 0.65, sz: 0.32, mat: "gold" },
    { x: -1.45, y: -5.9, z: 0, sx: 1.55, sy: 0.55, sz: 1.55, mat: "gunmetal" },
    // Right thigh
    { x: -1.45, y: -4.7, z: 0, sx: 1.72, sy: 1.85, sz: 1.68, mat: "red" },
    { x: -1.45, y: -4.55, z: 0.82, sx: 1.12, sy: 1.25, sz: 0.28, mat: "gold" },
    { x: -2.26, y: -4.75, z: 0, sx: 0.3, sy: 1.3, sz: 0.95, mat: "darkRed" },

    // Left foot & boot (x > 0)
    { x: 1.45, y: -9.1, z: 0.25, sx: 1.85, sy: 0.9, sz: 2.35, mat: "red" },
    { x: 1.45, y: -8.35, z: 0.15, sx: 1.75, sy: 0.72, sz: 1.95, mat: "darkRed" },
    { x: 1.45, y: -8.32, z: 1.05, sx: 1.3, sy: 0.38, sz: 0.36, mat: "gold" },
    // Left shin & knee
    { x: 1.45, y: -7.1, z: 0, sx: 1.65, sy: 1.75, sz: 1.65, mat: "red" },
    { x: 1.45, y: -6.15, z: 0.85, sx: 1.25, sy: 0.65, sz: 0.32, mat: "gold" },
    { x: 1.45, y: -5.9, z: 0, sx: 1.55, sy: 0.55, sz: 1.55, mat: "gunmetal" },
    // Left thigh
    { x: 1.45, y: -4.7, z: 0, sx: 1.72, sy: 1.85, sz: 1.68, mat: "red" },
    { x: 1.45, y: -4.55, z: 0.82, sx: 1.12, sy: 1.25, sz: 0.28, mat: "gold" },
    { x: 2.26, y: -4.75, z: 0, sx: 0.3, sy: 1.3, sz: 0.95, mat: "darkRed" },

    // Pelvis & belt block
    { x: 0, y: -3.25, z: 0, sx: 4.7, sy: 1.15, sz: 2.15, mat: "red" },
    { x: 0, y: -3.15, z: 1.04, sx: 1.4, sy: 0.82, sz: 0.34, mat: "gold" },
    { x: -1.85, y: -3.22, z: 0.88, sx: 1.0, sy: 0.55, sz: 0.45, mat: "darkGold" },
    { x: 1.85, y: -3.22, z: 0.88, sx: 1.0, sy: 0.55, sz: 0.45, mat: "darkGold" },
  ];
  figure.add(createVoxelGroup(legsSpecs, v, mats, voxelGeo));

  // ---- TORSO (subtle breathing) ----
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, -2.55 * v, 0);
  figure.add(torsoGroup);

  const torsoSpecs: VoxelSpec[] = [
    // Gunmetal waist core
    { x: 0, y: 0.35, z: 0, sx: 3.9, sy: 0.95, sz: 1.9, mat: "gunmetal" },
    { x: 0, y: 0.38, z: 0.95, sx: 2.2, sy: 0.72, sz: 0.32, mat: "darkRed" },
    { x: -1.65, y: 0.55, z: 0.82, sx: 0.95, sy: 0.78, sz: 0.48, mat: "gold" },
    { x: 1.65, y: 0.55, z: 0.82, sx: 0.95, sy: 0.78, sz: 0.48, mat: "gold" },

    // Main chest block
    { x: 0, y: 2.3, z: 0, sx: 5.15, sy: 3.05, sz: 2.45, mat: "red" },
    // Pectoral layered plates
    { x: -1.55, y: 2.55, z: 1.18, sx: 1.85, sy: 1.65, sz: 0.42, mat: "red" },
    { x: 1.55, y: 2.55, z: 1.18, sx: 1.85, sy: 1.65, sz: 0.42, mat: "red" },
    // Mark LXXXV gold shoulder/collar ribs
    { x: -2.15, y: 3.55, z: 0.75, sx: 1.1, sy: 0.72, sz: 1.45, mat: "gold" },
    { x: 2.15, y: 3.55, z: 0.75, sx: 1.1, sy: 0.72, sz: 1.45, mat: "gold" },
    { x: 0, y: 3.65, z: 1.15, sx: 2.25, sy: 0.5, sz: 0.55, mat: "gold" },
    // Gold lower rib accent strips
    { x: -1.85, y: 1.28, z: 1.15, sx: 1.1, sy: 0.55, sz: 0.4, mat: "gold" },
    { x: 1.85, y: 1.28, z: 1.15, sx: 1.1, sy: 0.55, sz: 0.4, mat: "gold" },
    // Back pack thruster silhouette
    { x: -1.05, y: 2.75, z: -1.3, sx: 1.1, sy: 1.85, sz: 0.52, mat: "darkRed" },
    { x: 1.05, y: 2.75, z: -1.3, sx: 1.1, sy: 1.85, sz: 0.52, mat: "darkRed" },
    { x: 0, y: 2.5, z: -1.34, sx: 0.9, sy: 1.35, sz: 0.48, mat: "gold" },
    // Chest arc reactor frame & glowing core
    { x: 0, y: 2.48, z: 1.32, sx: 1.36, sy: 1.36, sz: 0.34, mat: "gunmetal" },
    { x: 0, y: 2.48, z: 1.42, sx: 1.06, sy: 1.06, sz: 0.24, mat: "gold" },
    { x: 0, y: 2.48, z: 1.5, sx: 0.76, sy: 0.76, sz: 0.2, mat: "arcGlow" },
    // Neck collar ring
    { x: 0, y: 4.05, z: 0, sx: 2.1, sy: 0.65, sz: 1.8, mat: "gunmetal" },
  ];
  torsoGroup.add(createVoxelGroup(torsoSpecs, v, mats, voxelGeo));

  // Subtle sprite halo on chest arc reactor
  const arcHaloMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0x38bdf8,
    transparent: true,
    opacity: initialTheme === "dark" ? 0.52 : 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const arcHalo = new THREE.Sprite(arcHaloMat);
  arcHalo.position.set(0, 2.48 * v, 1.68 * v);
  arcHalo.scale.set(0.46, 0.46, 1);
  torsoGroup.add(arcHalo);

  // ---- RIGHT ARM (viewer's LEFT side, -X) — resting hero pose ----
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(-3.35 * v, 3.3 * v, 0);
  rightArmPivot.rotation.set(0.14, 0, -0.18);
  torsoGroup.add(rightArmPivot);

  const makeArmSpecs = (side: -1 | 1): VoxelSpec[] => [
    // Shoulder pauldron (gold top + red rim)
    { x: side * 0.25, y: 0.35, z: 0, sx: 1.85, sy: 1.35, sz: 1.85, mat: "red" },
    { x: side * 0.35, y: 0.85, z: 0, sx: 1.45, sy: 0.58, sz: 1.45, mat: "gold" },
    // Upper arm
    { x: side * 0.3, y: -1.0, z: 0, sx: 1.38, sy: 1.6, sz: 1.4, mat: "gold" },
    { x: side * 0.3, y: -1.95, z: 0, sx: 1.24, sy: 0.55, sz: 1.24, mat: "gunmetal" },
    // Gauntlet / forearm
    { x: side * 0.32, y: -3.15, z: 0.08, sx: 1.56, sy: 1.9, sz: 1.58, mat: "red" },
    { x: side * 0.32, y: -3.0, z: 0.9, sx: 0.95, sy: 0.92, sz: 0.3, mat: "gold" },
    // Hand block
    { x: side * 0.32, y: -4.45, z: 0.14, sx: 1.32, sy: 0.86, sz: 1.32, mat: "red" },
  ];

  rightArmPivot.add(createVoxelGroup(makeArmSpecs(-1), v, mats, voxelGeo));

  // ---- LEFT ARM (viewer's RIGHT side, +X) — SIGNATURE REPULSOR ARM ----
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(3.35 * v, 3.3 * v, 0);
  // Swung forward toward viewer with slight outward spread
  const baseLeftArmRotX = -1.16;
  const baseLeftArmRotZ = 0.28;
  const baseLeftArmRotY = 0.16;
  leftArmPivot.rotation.set(baseLeftArmRotX, baseLeftArmRotY, baseLeftArmRotZ);
  torsoGroup.add(leftArmPivot);

  leftArmPivot.add(createVoxelGroup(makeArmSpecs(1), v, mats, voxelGeo));

  // Palm repulsor emitter oriented outward from bottom of hand (-Y becomes outward +Z)
  const repulsorEmitter = new THREE.Group();
  repulsorEmitter.position.set(0.32 * v, -4.9 * v, 0.14 * v);
  // Point local +Z outward along arm tip (-Y)
  repulsorEmitter.rotation.x = Math.PI / 2;
  leftArmPivot.add(repulsorEmitter);

  // Palm bezel ring
  const palmRingGeo = new THREE.RingGeometry(0.044, 0.068, 20);
  const palmRingMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.92,
  });
  const palmRing = new THREE.Mesh(palmRingGeo, palmRingMat);
  repulsorEmitter.add(palmRing);

  // Palm bright inner core
  const palmCoreGeo = new THREE.CircleGeometry(0.044, 18);
  const palmCoreMat = new THREE.MeshBasicMaterial({
    color: 0xe0f8ff,
    side: THREE.DoubleSide,
  });
  const palmCore = new THREE.Mesh(palmCoreGeo, palmCoreMat);
  palmCore.position.z = 0.004;
  repulsorEmitter.add(palmCore);

  // Soft additive halo sprite on palm
  const palmHaloMat = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0x38bdf8,
    transparent: true,
    opacity: initialTheme === "dark" ? 0.65 : 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const palmHalo = new THREE.Sprite(palmHaloMat);
  palmHalo.position.z = 0.04;
  palmHalo.scale.set(0.28, 0.28, 1);
  repulsorEmitter.add(palmHalo);

  // Compact outer energy pulse cone (visible during blast)
  const beamOuterGeo = new THREE.CylinderGeometry(0.022, 0.16, 0.66, 18, 1, true);
  beamOuterGeo.rotateX(Math.PI / 2);
  beamOuterGeo.translate(0, 0, 0.35);
  const beamOuterMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beamOuter = new THREE.Mesh(beamOuterGeo, beamOuterMat);
  repulsorEmitter.add(beamOuter);

  // Tight white-blue inner pulse core
  const beamCoreGeo = new THREE.CylinderGeometry(0.01, 0.068, 0.46, 14, 1, true);
  beamCoreGeo.rotateX(Math.PI / 2);
  beamCoreGeo.translate(0, 0, 0.24);
  const beamCoreMat = new THREE.MeshBasicMaterial({
    color: 0xf0fbff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beamCore = new THREE.Mesh(beamCoreGeo, beamCoreMat);
  repulsorEmitter.add(beamCore);

  // Two compact expanding shockwave rings
  const shockGeo = new THREE.TorusGeometry(0.095, 0.011, 8, 28);
  const shockMatA = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const shockMatB = new THREE.MeshBasicMaterial({
    color: 0xe0f8ff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const shockA = new THREE.Mesh(shockGeo, shockMatA);
  const shockB = new THREE.Mesh(shockGeo, shockMatB);
  repulsorEmitter.add(shockA);
  repulsorEmitter.add(shockB);

  // Palm point light that kisses the red/gold armor with blue during firing
  const palmLight = new THREE.PointLight(0x38bdf8, initialTheme === "dark" ? 0.5 : 0.28, 2.8, 2);
  palmLight.position.set(0, 0, 0.16);
  repulsorEmitter.add(palmLight);

  // ---- HELMET / HEAD (oversized collectible voxel Iron Man helmet) ----
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 4.35 * v, 0.05 * v);
  torsoGroup.add(headPivot);

  const hv = 0.1; // slightly chunky collectible head voxel scale
  const headVoxelGeo = new RoundedBoxGeometry(hv * 0.97, hv * 0.97, hv * 0.97, 2, hv * 0.11);

  const headSpecs: VoxelSpec[] = [
    // Main crimson cranium block (5.4 wide x 5.2 tall x 5.1 deep)
    { x: 0, y: 2.8, z: -0.1, sx: 5.5, sy: 5.1, sz: 4.7, mat: "red" },
    // Crown center ridge
    { x: 0, y: 5.42, z: -0.2, sx: 2.5, sy: 0.48, sz: 4.1, mat: "darkRed" },
    { x: 0, y: 5.52, z: 1.1, sx: 1.65, sy: 0.34, sz: 1.4, mat: "gold" },

    // Ear disc pods
    { x: -2.92, y: 2.55, z: -0.05, sx: 0.52, sy: 1.55, sz: 1.55, mat: "gold" },
    { x: 2.92, y: 2.55, z: -0.05, sx: 0.52, sy: 1.55, sz: 1.55, mat: "gold" },
    { x: -3.12, y: 2.55, z: -0.05, sx: 0.25, sy: 0.85, sz: 0.85, mat: "gunmetal" },
    { x: 3.12, y: 2.55, z: -0.05, sx: 0.25, sy: 0.85, sz: 0.85, mat: "gunmetal" },

    // Iconic Gold Faceplate (layered crisp voxel reliefs)
    // Forehead & brow arch
    { x: 0, y: 4.12, z: 2.28, sx: 3.65, sy: 1.15, sz: 0.52, mat: "gold" },
    { x: -2.25, y: 4.3, z: 2.1, sx: 1.0, sy: 1.45, sz: 0.6, mat: "red" },
    { x: 2.25, y: 4.3, z: 2.1, sx: 1.0, sy: 1.45, sz: 0.6, mat: "red" },
    // Dark brow notch cutout
    { x: 0, y: 4.92, z: 2.18, sx: 1.2, sy: 0.62, sz: 0.58, mat: "red" },

    // Cheekbones & nose bridge
    { x: 0, y: 2.75, z: 2.34, sx: 1.05, sy: 1.45, sz: 0.52, mat: "gold" },
    { x: -2.02, y: 2.18, z: 2.22, sx: 1.28, sy: 1.18, sz: 0.54, mat: "gold" },
    { x: 2.02, y: 2.18, z: 2.22, sx: 1.28, sy: 1.18, sz: 0.54, mat: "gold" },

    // Lower jaw & chin guard
    { x: 0, y: 1.32, z: 2.32, sx: 3.75, sy: 1.25, sz: 0.56, mat: "gold" },
    { x: 0, y: 0.68, z: 2.22, sx: 2.25, sy: 0.65, sz: 0.62, mat: "gold" },
    { x: -1.85, y: 0.66, z: 2.05, sx: 1.55, sy: 0.72, sz: 0.68, mat: "red" },
    { x: 1.85, y: 0.66, z: 2.05, sx: 1.55, sy: 0.72, sz: 0.68, mat: "red" },

    // Subtle dark recessed mouth slit
    { x: 0, y: 1.26, z: 2.57, sx: 1.95, sy: 0.16, sz: 0.16, mat: "gunmetal" },
    // Dark recessed eye sockets behind glowing lenses
    { x: -1.32, y: 3.04, z: 2.22, sx: 1.52, sy: 0.62, sz: 0.42, mat: "gunmetal" },
    { x: 1.32, y: 3.04, z: 2.22, sx: 1.52, sy: 0.62, sz: 0.42, mat: "gunmetal" },

    // Back head tech seam
    { x: 0, y: 2.8, z: -2.45, sx: 2.4, sy: 2.9, sz: 0.34, mat: "darkRed" },
    { x: 0, y: 2.8, z: -2.55, sx: 1.1, sy: 1.9, sz: 0.28, mat: "gold" },
  ];
  headPivot.add(createVoxelGroup(headSpecs, hv, mats, headVoxelGeo));

  // Glowing ice-blue voxel visor eyes (subtle horizontal shift with cursor)
  const eyesGroup = new THREE.Group();
  headPivot.add(eyesGroup);
  const eyeSpecs: VoxelSpec[] = [
    { x: -1.32, y: 3.04, z: 2.46, sx: 1.22, sy: 0.36, sz: 0.24, mat: "eyeGlow" },
    { x: 1.32, y: 3.04, z: 2.46, sx: 1.22, sy: 0.36, sz: 0.24, mat: "eyeGlow" },
  ];
  eyesGroup.add(createVoxelGroup(eyeSpecs, hv, mats, headVoxelGeo));

  // ---- Animation State ----
  let reducedMotion = !!options?.reducedMotion;
  let pointerTracking = options?.pointerTracking ?? true;
  let isVisible = true;
  let isTabHidden = document.visibilityState === "hidden";
  let isDisposed = false;
  let rafId = 0;

  let targetYaw = 0;
  let targetPitch = 0;
  let currentYaw = 0;
  let currentPitch = 0;
  let lastPointerMove = 0;

  let repulsorActive = false;
  let repulsorStart = 0;
  let focusUntil = 0;
  let nextIdleFire = INITIAL_IDLE_DELAY;

  let elapsed = 0;
  let lastTime = performance.now();

  let baseArcEmissive = initialTheme === "dark" ? 1.5 : 1.05;
  let baseEyeEmissive = initialTheme === "dark" ? 1.3 : 0.9;
  let baseArcLight = initialTheme === "dark" ? 0.55 : 0.3;
  let basePalmLight = initialTheme === "dark" ? 0.5 : 0.28;
  let basePalmHalo = initialTheme === "dark" ? 0.65 : 0.42;

  const setRepulsorVisuals = (charge: number, beam: number, shock: number) => {
    const clampedCharge = THREE.MathUtils.clamp(charge, 0, 1);

    // Palm glow & sprite scale
    palmHaloMat.opacity = THREE.MathUtils.clamp(
      basePalmHalo + clampedCharge * 0.48,
      0,
      1,
    );
    const haloScale = 0.26 + clampedCharge * 0.34;
    palmHalo.scale.set(haloScale, haloScale, 1);

    // Point light illuminating armor
    palmLight.intensity = basePalmLight + clampedCharge * 3.1 + beam * 1.4;

    // Compact pulse beam cone
    beamOuterMat.opacity = beam * 0.52;
    beamOuter.scale.set(0.65 + beam * 0.6, 0.65 + beam * 0.6, 0.4 + beam * 0.9);
    beamCoreMat.opacity = beam * 0.88;
    beamCore.scale.set(0.6 + beam * 0.55, 0.6 + beam * 0.55, 0.45 + beam * 0.85);

    // Shockwave rings
    if (shock > 0 && shock < 1) {
      const sA = shock;
      shockA.position.z = 0.04 + sA * 0.58;
      shockA.scale.setScalar(0.55 + sA * 1.75);
      shockMatA.opacity = (1 - sA) * (1 - sA) * 0.72;

      const sB = THREE.MathUtils.clamp((shock - 0.16) / 0.84, 0, 1);
      if (sB > 0 && sB < 1) {
        shockB.position.z = 0.04 + sB * 0.44;
        shockB.scale.setScalar(0.45 + sB * 1.3);
        shockMatB.opacity = (1 - sB) * (1 - sB) * 0.8;
      } else {
        shockMatB.opacity = 0;
      }
    } else {
      shockMatA.opacity = 0;
      shockMatB.opacity = 0;
    }

    // Subtle chest reactor sympathetic surge
    mats.arcGlow.emissiveIntensity = baseArcEmissive + clampedCharge * 0.75;
    arcLight.intensity = baseArcLight + clampedCharge * 0.5;
  };

  const resetRepulsor = () => {
    repulsorActive = false;
    setRepulsorVisuals(0, 0, 0);
    leftArmPivot.rotation.set(baseLeftArmRotX, baseLeftArmRotY, baseLeftArmRotZ);
    options?.onRepulsorState?.(false);
  };

  const applyTheme = (theme: "dark" | "light") => {
    if (theme === "dark") {
      hemiLight.intensity = 1.15;
      keyLight.intensity = 2.2;
      fillLight.intensity = 0.9;
      rimLight.intensity = 0.85;
      backRightLight.intensity = 0.48;
      baseArcEmissive = 1.5;
      baseEyeEmissive = 1.3;
      baseArcLight = 0.55;
      basePalmLight = 0.5;
      basePalmHalo = 0.65;
      arcHaloMat.opacity = 0.52;
      shadowMat.opacity = 0.72;
    } else {
      hemiLight.intensity = 1.55;
      keyLight.intensity = 2.35;
      fillLight.intensity = 1.25;
      rimLight.intensity = 0.6;
      backRightLight.intensity = 0.25;
      baseArcEmissive = 1.05;
      baseEyeEmissive = 0.9;
      baseArcLight = 0.3;
      basePalmLight = 0.28;
      basePalmHalo = 0.42;
      arcHaloMat.opacity = 0.3;
      shadowMat.opacity = 0.38;
    }
    mats.arcGlow.emissiveIntensity = baseArcEmissive;
    mats.eyeGlow.emissiveIntensity = baseEyeEmissive;
    if (!repulsorActive) setRepulsorVisuals(0, 0, 0);
    if (!rafId && !isDisposed) renderer.render(scene, camera);
  };

  const fireRepulsor = (focusViewer = false) => {
    if (isDisposed) return;
    if (reducedMotion) {
      // Brief accessible calm state without rapid motion
      setRepulsorVisuals(0.65, 0, 0);
      options?.onRepulsorState?.(true);
      renderer.render(scene, camera);
      window.setTimeout(() => {
        if (!isDisposed) {
          setRepulsorVisuals(0, 0, 0);
          options?.onRepulsorState?.(false);
          renderer.render(scene, camera);
        }
      }, 900);
      return;
    }

    repulsorActive = true;
    repulsorStart = elapsed;
    nextIdleFire = elapsed + 9.5 + Math.random() * 4.5;
    if (focusViewer) {
      focusUntil = elapsed + 2.0;
      targetYaw = 0;
      targetPitch = -0.04;
    }
    options?.onRepulsorState?.(true);
    if (!rafId) startLoop();
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!pointerTracking || reducedMotion || event.pointerType === "touch") return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height * 0.4;

    const normX = THREE.MathUtils.clamp(
      (event.clientX - centerX) / (window.innerWidth * 0.42),
      -1,
      1,
    );
    const normY = THREE.MathUtils.clamp(
      (event.clientY - centerY) / (window.innerHeight * 0.42),
      -1,
      1,
    );

    targetYaw = normX * MAX_YAW;
    targetPitch = normY * MAX_PITCH;
    lastPointerMove = performance.now();
  };

  const handlePointerReset = () => {
    targetYaw = 0;
    targetPitch = 0;
  };

  const shouldAnimate = () => !isDisposed && !reducedMotion && isVisible && !isTabHidden;

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const tick = (now: number) => {
    rafId = 0;
    if (!shouldAnimate()) return;

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    // Gentle breathing on torso
    const breath = Math.sin(elapsed * 2.0);
    torsoGroup.position.y = -2.55 * v + breath * 0.011;
    torsoGroup.scale.set(1 - breath * 0.005, 1 + breath * 0.01, 1 - breath * 0.005);

    // Subtle idle sway on right arm
    rightArmPivot.rotation.z = -0.18 - Math.sin(elapsed * 1.4) * 0.022;
    rightArmPivot.rotation.x = 0.14 + Math.cos(elapsed * 1.2) * 0.016;

    // Trigger restrained idle repulsor pulse occasionally
    if (!repulsorActive && elapsed >= nextIdleFire) {
      fireRepulsor(false);
    }

    // Update left-hand repulsor sequence
    let armOffsetX = 0;
    let armOffsetZ = Math.sin(elapsed * 1.35) * 0.016;
    if (repulsorActive) {
      const p = (elapsed - repulsorStart) / REPULSOR_DURATION;
      if (p >= 1) {
        resetRepulsor();
      } else {
        let charge = 0;
        let beam = 0;
        let shock = 0;

        if (p < 0.28) {
          // Charge up & raise arm slightly
          const cp = p / 0.28;
          const ease = cp * cp * (3 - 2 * cp);
          charge = ease;
          armOffsetX = -0.2 * ease;
        } else if (p < 0.56) {
          // Compact energy pulse shoots outward + slight crisp recoil
          const bp = (p - 0.28) / 0.28;
          charge = 1;
          beam = Math.sin(bp * Math.PI);
          shock = bp * 0.72;
          armOffsetX = -0.2 + Math.sin(bp * Math.PI) * 0.12;
        } else {
          // Smooth fade back to standby
          const fp = (p - 0.56) / 0.44;
          const easeOut = 1 - fp;
          charge = easeOut * easeOut;
          beam = Math.max(0, (1 - fp * 2.2) * 0.35);
          shock = 0.72 + fp * 0.28;
          armOffsetX = -0.2 * easeOut;
        }

        setRepulsorVisuals(charge, beam, shock);
      }
    } else {
      // Gentle resting standby pulse on arc reactor & palm
      const idlePulse = 0.5 + 0.5 * Math.sin(elapsed * 2.8);
      palmHaloMat.opacity = basePalmHalo * (0.85 + idlePulse * 0.25);
      mats.arcGlow.emissiveIntensity = baseArcEmissive * (0.94 + idlePulse * 0.14);
    }

    leftArmPivot.rotation.set(
      baseLeftArmRotX + armOffsetX,
      baseLeftArmRotY,
      baseLeftArmRotZ + armOffsetZ,
    );

    // Smooth helmet cursor tracking (or gentle idle wander / focus on viewer)
    const isFocusing = elapsed < focusUntil;
    const isPointerIdle = !pointerTracking || now - lastPointerMove > 2800;
    const desiredYaw = isFocusing
      ? 0.08
      : isPointerIdle
        ? Math.sin(elapsed * 0.58) * 0.09
        : targetYaw;
    const desiredPitch = isFocusing
      ? -0.04
      : isPointerIdle
        ? Math.sin(elapsed * 0.42 + 0.6) * 0.035
        : targetPitch;

    const alpha = 1 - Math.exp(-7.5 * dt);
    currentYaw = THREE.MathUtils.lerp(currentYaw, desiredYaw, alpha);
    currentPitch = THREE.MathUtils.lerp(currentPitch, desiredPitch, alpha);

    // Keep body mostly stationary (tiny sympathetic shoulder turn)
    root.rotation.y = -0.14 + currentYaw * 0.1;

    headPivot.rotation.y = currentYaw;
    headPivot.rotation.x = currentPitch;
    headPivot.rotation.z = Math.sin(elapsed * 0.7) * 0.012;

    // Subtle visor eye direction shift inside faceplate
    eyesGroup.position.x = currentYaw * 0.018;
    eyesGroup.position.y = -currentPitch * 0.014;
    mats.eyeGlow.emissiveIntensity =
      baseEyeEmissive + (repulsorActive ? 0.35 : 0);

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!shouldAnimate() || rafId) return;
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(tick);
  };

  const handleVisibility = () => {
    isTabHidden = document.visibilityState === "hidden";
    if (isTabHidden) {
      stopLoop();
    } else {
      startLoop();
    }
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("blur", handlePointerReset);
  document.addEventListener("visibilitychange", handleVisibility);

  // Initial render
  renderer.render(scene, camera);
  startLoop();

  return {
    triggerRepulsor(opts) {
      fireRepulsor(!!opts?.focusViewer);
    },
    setTheme(theme) {
      applyTheme(theme);
    },
    setVisible(visible) {
      isVisible = visible;
      if (visible) {
        startLoop();
      } else {
        stopLoop();
      }
    },
    setReducedMotion(reduced) {
      reducedMotion = reduced;
      if (reduced) {
        stopLoop();
        resetRepulsor();
        headPivot.rotation.set(0, 0, 0);
        eyesGroup.position.set(0, 0, 0);
        root.rotation.y = -0.14;
        renderer.render(scene, camera);
      } else {
        startLoop();
      }
    },
    setPointerTracking(enabled) {
      pointerTracking = enabled;
      if (!enabled) {
        targetYaw = 0;
        targetPitch = 0;
      }
    },
    resize(w, h) {
      const safeW = Math.max(w, 120);
      const safeH = Math.max(h, 120);
      camera.aspect = safeW / safeH;
      camera.updateProjectionMatrix();
      renderer.setSize(safeW, safeH);
      if (!rafId && !isDisposed) renderer.render(scene, camera);
    },
    dispose() {
      isDisposed = true;
      stopLoop();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handlePointerReset);
      document.removeEventListener("visibilitychange", handleVisibility);

      voxelGeo.dispose();
      headVoxelGeo.dispose();
      shadowGeo.dispose();
      palmRingGeo.dispose();
      palmCoreGeo.dispose();
      beamOuterGeo.dispose();
      beamCoreGeo.dispose();
      shockGeo.dispose();

      Object.values(mats).forEach((m) => m.dispose());
      shadowMat.dispose();
      arcHaloMat.dispose();
      palmRingMat.dispose();
      palmCoreMat.dispose();
      palmHaloMat.dispose();
      beamOuterMat.dispose();
      beamCoreMat.dispose();
      shockMatA.dispose();
      shockMatB.dispose();

      glowTexture.dispose();
      shadowTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
