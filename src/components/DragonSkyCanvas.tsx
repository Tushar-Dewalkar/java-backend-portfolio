import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Pause, Play, Sparkles } from 'lucide-react';
import { getMetaContent, getResolvedTheme } from '../lib/theme';

function createDragonScaleTextures(): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colCanvas = document.createElement('canvas');
  const bmpCanvas = document.createElement('canvas');
  const rghCanvas = document.createElement('canvas');
  colCanvas.width = bmpCanvas.width = rghCanvas.width = size;
  colCanvas.height = bmpCanvas.height = rghCanvas.height = size;

  const colCtx = colCanvas.getContext('2d')!;
  const bmpCtx = bmpCanvas.getContext('2d')!;
  const rghCtx = rghCanvas.getContext('2d')!;

  colCtx.fillStyle = '#e7dfd0';
  colCtx.fillRect(0, 0, size, size);
  bmpCtx.fillStyle = '#242424';
  bmpCtx.fillRect(0, 0, size, size);
  rghCtx.fillStyle = '#555555';
  rghCtx.fillRect(0, 0, size, size);

  const cols = 10;
  const rows = 12;
  const cellW = size / cols;
  const cellH = size / rows;

  for (let row = -1; row <= rows + 1; row++) {
    const offsetX = row % 2 === 0 ? 0 : cellW * 0.5;
    for (let col = -1; col <= cols + 1; col++) {
      const cx = col * cellW + offsetX;
      const cy = row * cellH;
      const rw = cellW * 0.56;
      const rh = cellH * 0.92;

      // Overlapping pointed shield scale path
      const drawScalePath = (ctx: CanvasRenderingContext2D) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy - rh * 0.58);
        ctx.quadraticCurveTo(cx + rw, cy - rh * 0.15, cx + rw * 0.72, cy + rh * 0.45);
        ctx.quadraticCurveTo(cx, cy + rh * 0.85, cx, cy + rh * 0.85);
        ctx.quadraticCurveTo(cx - rw * 0.72, cy + rh * 0.45, cx - rw, cy - rh * 0.15);
        ctx.closePath();
      };

      // Color gradient: ivory pearl center -> warm gold rim
      const colGrad = colCtx.createRadialGradient(cx, cy, rw * 0.1, cx, cy + rh * 0.1, rh);
      colGrad.addColorStop(0, '#fcfaf4');
      colGrad.addColorStop(0.68, '#f0e7d5');
      colGrad.addColorStop(0.92, '#d9b568');
      colGrad.addColorStop(1, '#9c7834');
      drawScalePath(colCtx);
      colCtx.fillStyle = colGrad;
      colCtx.fill();
      colCtx.lineWidth = 1.4;
      colCtx.strokeStyle = 'rgba(182, 134, 48, 0.55)';
      colCtx.stroke();

      // Bump height: domed center ridge + recessed dark seam
      const bmpGrad = bmpCtx.createRadialGradient(cx, cy - rh * 0.05, rw * 0.06, cx, cy + rh * 0.1, rh * 0.95);
      bmpGrad.addColorStop(0, '#ffffff');
      bmpGrad.addColorStop(0.55, '#bcbcbc');
      bmpGrad.addColorStop(0.88, '#555555');
      bmpGrad.addColorStop(1, '#121212');
      drawScalePath(bmpCtx);
      bmpCtx.fillStyle = bmpGrad;
      bmpCtx.fill();

      // Roughness: smooth specular ivory center, brushed metallic rim
      const rghGrad = rghCtx.createRadialGradient(cx, cy, rw * 0.1, cx, cy, rh);
      rghGrad.addColorStop(0, '#3a3a3a');
      rghGrad.addColorStop(0.8, '#525252');
      rghGrad.addColorStop(1, '#262626');
      drawScalePath(rghCtx);
      rghCtx.fillStyle = rghGrad;
      rghCtx.fill();
    }
  }

  const colorMap = new THREE.CanvasTexture(colCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.repeat.set(3, 18);

  const bumpMap = new THREE.CanvasTexture(bmpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 18);

  const roughnessMap = new THREE.CanvasTexture(rghCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 18);

  return { colorMap, bumpMap, roughnessMap };
}

function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 228, 156, 0.72)');
  grad.addColorStop(0.65, 'rgba(235, 178, 72, 0.18)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCloudTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(215, 222, 238, 0.25)');
  grad.addColorStop(0.45, 'rgba(130, 145, 175, 0.12)');
  grad.addColorStop(1, 'rgba(20, 25, 38, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Evaluates a continuous 3D sky-glide path for the white-gold dragon.
 * Sweeps behind the hero glass card initially, then glides across sections on scroll.
 */
function evaluateDragonPoint(
  u: number,
  time: number,
  scrollP: number,
  pointerX: number,
  pointerY: number,
  target: THREE.Vector3,
): THREE.Vector3 {
  const heroWeight = Math.max(0, 1 - scrollP * 3.5);
  const swim = time * 1.35 - u * 8.2 + scrollP * 10.5;

  const macroHeadX = 2.05 * Math.cos(scrollP * Math.PI * 2.1) + heroWeight * 0.15;
  const macroHeadY = 1.05 * Math.cos(scrollP * Math.PI * 1.65) - Math.sin(scrollP * Math.PI * 0.85) * 0.35;

  const archX =
    -Math.sin(u * Math.PI * 2.1 + scrollP * 3.1) * (1.75 + u * 1.15) -
    u * 2.4 * Math.cos(scrollP * Math.PI * 1.9);

  const archY =
    Math.sin(u * Math.PI * 2.0) * 1.12 -
    u * 2.5 +
    Math.cos(swim) * (0.14 + u * 0.3);

  const archZ =
    Math.cos(u * Math.PI * 2.2 + scrollP * 2.4) * 1.15 - u * 2.15;

  const waveX = Math.sin(swim * 0.88) * (0.12 + u * 0.36);

  return target.set(
    macroHeadX + archX + waveX + pointerX * 0.32 * (1 - u * 0.55),
    macroHeadY + archY + pointerY * 0.22 * (1 - u * 0.55),
    archZ + 0.8,
  );
}

function sculptMeshVertices(
  geo: THREE.BufferGeometry,
  deformer: (v: THREE.Vector3) => void,
): THREE.BufferGeometry {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    deformer(v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function buildRealisticDragonHead(
  scaleMat: THREE.Material,
  goldMat: THREE.Material,
  eyeGlowMat: THREE.Material,
  pupilMat: THREE.Material,
): { group: THREE.Group; lowerJaw: THREE.Group } {
  const group = new THREE.Group();

  // Organically sculpted upper skull & elongated tapering reptilian snout
  const skullGeo = sculptMeshVertices(new THREE.SphereGeometry(0.65, 28, 22), (v) => {
    // Stretch forward along +Z into tapered dragon snout
    if (v.z > 0) {
      const t = v.z / 0.65;
      v.z = t * 1.48;
      v.x *= 1 - t * 0.42;
      v.y *= 1 - t * 0.34;
      // Nostrils & nasal bridge arch
      if (t > 0.65) {
        v.y += Math.sin((t - 0.65) * 6) * 0.06;
        v.x *= 1 + Math.sin((t - 0.72) * 8) * 0.14;
      }
    } else {
      v.z *= 1.3;
      v.x *= 1.08;
    }
    // Flatten palate slightly underneath & add subtle brow ridge
    if (v.y < -0.1) v.y *= 0.62;
    if (v.y > 0.12 && v.z > 0.1 && v.z < 0.75) {
      v.y += Math.abs(v.x) * 0.25;
    }
  });
  const skull = new THREE.Mesh(skullGeo, scaleMat);
  group.add(skull);

  // Armored golden nasal ridge plates
  const ridgeGeo = sculptMeshVertices(new THREE.SphereGeometry(0.24, 16, 12), (v) => {
    v.z *= 3.8;
    v.y *= 0.42;
    v.x *= 0.7;
  });
  const nasalRidge = new THREE.Mesh(ridgeGeo, goldMat);
  nasalRidge.position.set(0, 0.34, 0.68);
  group.add(nasalRidge);

  for (const side of [-1, 1]) {
    // Swept metallic brow crest overhanging eye socket
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.22, 0.32, 0.72),
      new THREE.Vector3(side * 0.46, 0.4, 0.22),
      new THREE.Vector3(side * 0.56, 0.3, -0.35),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(browCurve, 14, 0.08, 7, false), goldMat));

    // Glowing molten gold eye + dark reptilian slit pupil
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), eyeGlowMat);
    eye.position.set(side * 0.42, 0.19, 0.34);
    eye.scale.set(0.75, 0.9, 1.15);
    group.add(eye);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), pupilMat);
    pupil.position.set(side * 0.47, 0.19, 0.37);
    pupil.scale.set(0.35, 1.3, 0.45);
    group.add(pupil);

    // Flared organic cheekbone horn fins
    for (let k = 0; k < 3; k++) {
      const cheekCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.48, -0.02 - k * 0.07, 0.15 - k * 0.12),
        new THREE.Vector3(side * (0.76 + k * 0.08), 0.02 - k * 0.1, -0.35 - k * 0.15),
        new THREE.Vector3(side * (0.88 + k * 0.06), 0.12 - k * 0.12, -0.85 - k * 0.18),
      ]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(cheekCurve, 12, 0.048 - k * 0.008, 6, false), goldMat));
    }

    // Upper curved fangs + row of smaller teeth
    for (let t = 0; t < 4; t++) {
      const fangSize = t === 0 ? 0.24 : 0.11;
      const fang = new THREE.Mesh(new THREE.ConeGeometry(t === 0 ? 0.048 : 0.026, fangSize, 6), scaleMat);
      fang.rotation.x = Math.PI - 0.12;
      fang.position.set(side * (0.24 + t * 0.045), -0.14, 1.24 - t * 0.22);
      group.add(fang);
    }

    // Branched Imperial Deer-Style Dragon Antlers
    const antlerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.22, 0.4, -0.12),
      new THREE.Vector3(side * 0.42, 0.88, -0.78),
      new THREE.Vector3(side * 0.58, 1.28, -1.62),
      new THREE.Vector3(side * 0.36, 1.58, -2.32),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(antlerCurve, 22, 0.065, 8, false), goldMat));

    const tine1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.4, 0.78, -0.68),
      new THREE.Vector3(side * 0.76, 1.18, -0.98),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(tine1, 10, 0.038, 6, false), goldMat));

    const tine2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.52, 1.14, -1.35),
      new THREE.Vector3(side * 0.22, 1.52, -1.65),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(tine2, 10, 0.032, 6, false), goldMat));

    // Sinuous glowing golden whiskers streaming smoothly
    const whiskerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.24, 0.0, 1.32),
      new THREE.Vector3(side * 0.88, 0.22, 1.55),
      new THREE.Vector3(side * 1.56, -0.22, 0.88),
      new THREE.Vector3(side * 2.02, 0.14, -0.18),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(whiskerCurve, 24, 0.026, 6, false), eyeGlowMat));
  }

  // Sculpted lower mandible
  const lowerJaw = new THREE.Group();
  lowerJaw.position.set(0, -0.14, 0.15);
  const jawGeo = sculptMeshVertices(new THREE.SphereGeometry(0.42, 20, 14), (v) => {
    if (v.z > 0) {
      const t = v.z / 0.42;
      v.z = t * 1.24;
      v.x *= 1 - t * 0.46;
      v.y *= 0.42;
    } else {
      v.y *= 0.45;
    }
  });
  lowerJaw.add(new THREE.Mesh(jawGeo, scaleMat));

  // Golden dragon chin beard strands
  for (const offset of [-0.08, 0, 0.08]) {
    const beardCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(offset, -0.06, 0.95),
      new THREE.Vector3(offset * 1.8, -0.35, 0.72),
      new THREE.Vector3(offset * 2.6, -0.58, 0.25),
    ]);
    lowerJaw.add(new THREE.Mesh(new THREE.TubeGeometry(beardCurve, 12, 0.028, 5, false), goldMat));
  }

  for (const side of [-1, 1]) {
    const lFang = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.2, 6), scaleMat);
    lFang.position.set(side * 0.2, 0.06, 1.05);
    lowerJaw.add(lFang);
  }
  lowerJaw.rotation.x = 0.28;
  group.add(lowerJaw);

  // Flowing layered golden flame-mane strands cradling neck (replaces stiff straight spikes!)
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2;
    const rad = 0.48 + (i % 2) * 0.12;
    const maneCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(angle) * 0.42, Math.sin(angle) * 0.36, -0.35),
      new THREE.Vector3(Math.cos(angle) * rad * 1.25, Math.sin(angle) * rad * 1.15, -0.95),
      new THREE.Vector3(
        Math.cos(angle + 0.22) * rad * 1.05,
        Math.sin(angle + 0.22) * rad * 0.95,
        -1.65 - (i % 3) * 0.2,
      ),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(maneCurve, 12, 0.045, 5, false), goldMat));
  }

  return { group, lowerJaw };
}

function buildDragonLimb(scaleMat: THREE.Material, goldMat: THREE.Material, side: number): THREE.Group {
  const limb = new THREE.Group();
  const shoulderCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(side * 0.32, -0.22, 0.06),
    new THREE.Vector3(side * 0.48, -0.52, 0.28),
    new THREE.Vector3(side * 0.44, -0.72, 0.48),
  ]);
  limb.add(new THREE.Mesh(new THREE.TubeGeometry(shoulderCurve, 14, 0.11, 7, false), scaleMat));

  // Elbow flame tuft
  const tuftCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.32, -0.24, 0.04),
    new THREE.Vector3(side * 0.46, -0.18, -0.34),
  ]);
  limb.add(new THREE.Mesh(new THREE.TubeGeometry(tuftCurve, 8, 0.032, 5, false), goldMat));

  // 4 curved eagle-like golden talons
  for (let c = -1.5; c <= 1.5; c += 1) {
    const clawCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.44 + c * 0.045, -0.72, 0.48),
      new THREE.Vector3(side * 0.44 + c * 0.065, -0.82, 0.66),
      new THREE.Vector3(side * 0.44 + c * 0.075, -0.95, 0.62),
    ]);
    limb.add(new THREE.Mesh(new THREE.TubeGeometry(clawCurve, 8, 0.022, 5, false), goldMat));
  }

  return limb;
}

function createTerrainGeometry(width: number, depth: number, segX: number, segZ: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const valleyMask = Math.min(1, Math.pow(Math.abs(x) / (width * 0.46), 1.3) + 0.18);
    const ridge1 = Math.abs(Math.sin(x * 0.36 + seed) * Math.cos(z * 0.42 - seed));
    const ridge2 = Math.abs(Math.sin(x * 0.85 - z * 0.6 + seed * 2)) * 0.45;
    const ridge3 = Math.sin(x * 1.9 + z * 1.7) * 0.12;
    const h = (ridge1 * 3.8 + ridge2 * 1.8 + ridge3) * valleyMask;
    pos.setY(i, h);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export const DragonSkyCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const [userPaused, setUserPaused] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    pausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let prefersReduced = reduceMotionQuery?.matches ?? false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // RoomEnvironment IBL makes ivory clearcoat scales & 24K gold gleam realistically
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    camera.position.set(0, 0.05, 13.4);

    const renderTarget = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      samples: 4,
    });
    const composer = new EffectComposer(renderer, renderTarget);
    composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    composer.setSize(width, height);

    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.34, 0.44, 0.86);
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    // Three-point dramatic celestial lighting
    const ambient = new THREE.AmbientLight(0x2d3a54, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.4);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const goldRimLight = new THREE.DirectionalLight(0xf6c453, 2.8);
    goldRimLight.position.set(-7, -2, 5);
    scene.add(goldRimLight);

    const dragonAuraLight = new THREE.PointLight(0xffd166, 2.2, 13, 1.5);
    scene.add(dragonAuraLight);

    // High-craft Procedural Scale Textures + Materials
    const scaleTextures = createDragonScaleTextures();
    const bodyScaleMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: scaleTextures.colorMap,
      bumpMap: scaleTextures.bumpMap,
      bumpScale: 0.045,
      roughnessMap: scaleTextures.roughnessMap,
      roughness: 0.32,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.2,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf4c24f,
      metalness: 0.92,
      roughness: 0.18,
      emissive: 0xd97706,
      emissiveIntensity: 0.32,
    });

    const dorsalFinMat = new THREE.MeshStandardMaterial({
      color: 0xffd36e,
      metalness: 0.85,
      roughness: 0.22,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.65,
      side: THREE.DoubleSide,
    });

    const eyeGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfff5cc,
      emissive: 0xffc845,
      emissiveIntensity: 2.1,
      roughness: 0.1,
    });

    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x1a0d02 });

    // ==================== CONTINUOUS LOFTED DRAGON BODY MESH ====================
    const RINGS = 112;
    const RADIAL = 24;
    const bodyVertCount = (RINGS + 1) * (RADIAL + 1);
    const bodyPositions = new Float32Array(bodyVertCount * 3);
    const bodyUvs = new Float32Array(bodyVertCount * 2);
    const bodyIndices: number[] = [];

    for (let i = 0; i <= RINGS; i++) {
      const vCoord = i / RINGS;
      for (let j = 0; j <= RADIAL; j++) {
        const uCoord = j / RADIAL;
        const idx = i * (RADIAL + 1) + j;
        bodyUvs[idx * 2] = uCoord;
        bodyUvs[idx * 2 + 1] = vCoord;
      }
    }
    for (let i = 0; i < RINGS; i++) {
      for (let j = 0; j < RADIAL; j++) {
        const a = i * (RADIAL + 1) + j;
        const b = (i + 1) * (RADIAL + 1) + j;
        const c = (i + 1) * (RADIAL + 1) + (j + 1);
        const d = i * (RADIAL + 1) + (j + 1);
        bodyIndices.push(a, b, d, b, c, d);
      }
    }

    const bodyGeo = new THREE.BufferGeometry();
    bodyGeo.setAttribute('position', new THREE.BufferAttribute(bodyPositions, 3));
    bodyGeo.setAttribute('uv', new THREE.BufferAttribute(bodyUvs, 2));
    bodyGeo.setIndex(bodyIndices);
    const dragonBodyMesh = new THREE.Mesh(bodyGeo, bodyScaleMat);
    dragonBodyMesh.frustumCulled = false;
    scene.add(dragonBodyMesh);

    // ==================== CONTINUOUS WAVY GOLDEN DORSAL CREST ====================
    const finGeo = new THREE.BufferGeometry();
    const finPositions = new Float32Array((RINGS * 2 + 2) * 3);
    const finIndices: number[] = [];
    for (let i = 0; i < RINGS; i++) {
      const base0 = i * 2;
      const tip0 = i * 2 + 1;
      const base1 = (i + 1) * 2;
      const tip1 = (i + 1) * 2 + 1;
      finIndices.push(base0, base1, tip0, base1, tip1, tip0);
    }
    finGeo.setAttribute('position', new THREE.BufferAttribute(finPositions, 3));
    finGeo.setIndex(finIndices);
    const dorsalFinMesh = new THREE.Mesh(finGeo, dorsalFinMat);
    dorsalFinMesh.frustumCulled = false;
    scene.add(dorsalFinMesh);

    // Sculpted Head & Limbs
    const { group: headGroup, lowerJaw } = buildRealisticDragonHead(
      bodyScaleMat,
      goldMat,
      eyeGlowMat,
      pupilMat,
    );
    scene.add(headGroup);

    const limbs = [
      { mesh: buildDragonLimb(bodyScaleMat, goldMat, -1), segIndex: 22, phase: 0 },
      { mesh: buildDragonLimb(bodyScaleMat, goldMat, 1), segIndex: 22, phase: Math.PI },
      { mesh: buildDragonLimb(bodyScaleMat, goldMat, -1), segIndex: 66, phase: Math.PI },
      { mesh: buildDragonLimb(bodyScaleMat, goldMat, 1), segIndex: 66, phase: 0 },
    ];
    limbs.forEach((l) => scene.add(l.mesh));

    // Procedural Jagged Mountain Terrain Silhouettes
    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x0b0d14,
      roughness: 0.94,
      metalness: 0.06,
      flatShading: true,
    });
    const fgMountainGeo = createTerrainGeometry(34, 12, 48, 22, 1.4);
    const fgMountain = new THREE.Mesh(fgMountainGeo, terrainMat);
    fgMountain.position.set(0, -5.25, -4.2);
    scene.add(fgMountain);

    const bgMountainGeo = createTerrainGeometry(46, 16, 48, 22, 5.2);
    const bgMountain = new THREE.Mesh(bgMountainGeo, terrainMat);
    bgMountain.position.set(2, -4.9, -9.8);
    scene.add(bgMountain);

    // Floating Celestial Golden Embers
    const EMBER_COUNT = 220;
    const glowTex = createSoftGlowTexture();
    const emberGeo = new THREE.BufferGeometry();
    const emberPositions = new Float32Array(EMBER_COUNT * 3);
    const emberSeeds = new Float32Array(EMBER_COUNT);
    for (let i = 0; i < EMBER_COUNT; i++) {
      emberSeeds[i] = Math.random();
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
    const emberMat = new THREE.PointsMaterial({
      size: 0.2,
      map: glowTex,
      color: 0xffd770,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const emberPoints = new THREE.Points(emberGeo, emberMat);
    scene.add(emberPoints);

    // Soft Horizon Smoke Clouds
    const CLOUD_COUNT = 105;
    const cloudTex = createCloudTexture();
    const cloudGeo = new THREE.BufferGeometry();
    const cloudPos = new Float32Array(CLOUD_COUNT * 3);
    const cloudBase = new Float32Array(CLOUD_COUNT * 3);
    for (let i = 0; i < CLOUD_COUNT; i++) {
      const cx = (Math.random() - 0.5) * 26;
      const cy = -4.5 + Math.random() * 7.6;
      const cz = -5.5 + Math.random() * 5.0;
      cloudBase[i * 3] = cx;
      cloudBase[i * 3 + 1] = cy;
      cloudBase[i * 3 + 2] = cz;
      cloudPos[i * 3] = cx;
      cloudPos[i * 3 + 1] = cy;
      cloudPos[i * 3 + 2] = cz;
    }
    cloudGeo.setAttribute('position', new THREE.BufferAttribute(cloudPos, 3));
    const cloudMat = new THREE.PointsMaterial({
      size: 4.8,
      map: cloudTex,
      color: 0x9aa8c7,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const cloudPoints = new THREE.Points(cloudGeo, cloudMat);
    scene.add(cloudPoints);

    const applySceneTheme = () => {
      const dark = getResolvedTheme(getMetaContent()) === 'dark';
      if (dark) {
        scene.background = new THREE.Color(0x06070c);
        scene.fog = new THREE.FogExp2(0x070910, 0.052);
        terrainMat.color.setHex(0x0a0d15);
        cloudMat.color.setHex(0x9aa8c7);
        cloudMat.opacity = 0.34;
        bloomPass.strength = 0.34;
        scene.environmentIntensity = 0.72;
      } else {
        scene.background = new THREE.Color(0xf6f1e5);
        scene.fog = new THREE.FogExp2(0xf4ede0, 0.044);
        terrainMat.color.setHex(0xd6ccb6);
        cloudMat.color.setHex(0xffffff);
        cloudMat.opacity = 0.45;
        bloomPass.strength = 0.2;
        scene.environmentIntensity = 0.55;
      }
    };

    applySceneTheme();
    const metaEl = document.querySelector('meta[name="color-scheme"]');
    const metaObserver = new MutationObserver(applySceneTheme);
    if (metaEl) metaObserver.observe(metaEl, { attributes: true, attributeFilter: ['content'] });

    let targetScrollP = 0;
    let smoothScrollP = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      targetScrollP = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handlePointer = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };

    const handleMotionChange = (ev: MediaQueryListEvent) => {
      prefersReduced = ev.matches;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });
    window.addEventListener('resize', handleResize);
    reduceMotionQuery?.addEventListener?.('change', handleMotionChange);

    // Preallocated scratch math objects for Bishop parallel-transport lofting (zero GC per frame)
    const spinePoints: THREE.Vector3[] = Array.from({ length: RINGS + 1 }, () => new THREE.Vector3());
    const tangents: THREE.Vector3[] = Array.from({ length: RINGS + 1 }, () => new THREE.Vector3());
    const upNormals: THREE.Vector3[] = Array.from({ length: RINGS + 1 }, () => new THREE.Vector3());
    const binormals: THREE.Vector3[] = Array.from({ length: RINGS + 1 }, () => new THREE.Vector3());
    const worldUp = new THREE.Vector3(0, 1, 0);
    const transportQuat = new THREE.Quaternion();
    const lookTarget = new THREE.Vector3();

    const timer = new THREE.Timer();
    timer.connect(document);
    let simTime = 0;

    const renderFrame = (dt: number) => {
      const frozen = pausedRef.current || prefersReduced;
      if (!frozen) {
        simTime += Math.min(dt, 0.05);
      }

      smoothScrollP += (targetScrollP - smoothScrollP) * 0.1;
      smoothPointerX += (pointerX - smoothPointerX) * 0.06;
      smoothPointerY += (pointerY - smoothPointerY) * 0.06;

      camera.position.x = smoothPointerX * 0.42;
      camera.position.y = 0.05 - smoothScrollP * 0.35 + smoothPointerY * 0.28;
      camera.lookAt(0, -smoothScrollP * 0.35, 0);

      // 1. Evaluate 113 smooth spline points
      for (let i = 0; i <= RINGS; i++) {
        const u = i / RINGS;
        evaluateDragonPoint(u, simTime, smoothScrollP, smoothPointerX, smoothPointerY, spinePoints[i]);
      }

      // 2. Compute tangents & twist-free Bishop parallel-transport frames
      for (let i = 0; i <= RINGS; i++) {
        if (i === 0) {
          tangents[i].subVectors(spinePoints[0], spinePoints[1]).normalize();
        } else if (i === RINGS) {
          tangents[i].subVectors(spinePoints[RINGS - 1], spinePoints[RINGS]).normalize();
        } else {
          tangents[i].subVectors(spinePoints[i - 1], spinePoints[i + 1]).normalize();
        }
      }

      // Stable upward normal at head (orthogonal to tangent[0])
      binormals[0].crossVectors(worldUp, tangents[0]);
      if (binormals[0].lengthSq() < 1e-4) binormals[0].set(1, 0, 0);
      binormals[0].normalize();
      upNormals[0].crossVectors(tangents[0], binormals[0]).normalize();

      for (let i = 1; i <= RINGS; i++) {
        transportQuat.setFromUnitVectors(tangents[i - 1], tangents[i]);
        upNormals[i].copy(upNormals[i - 1]).applyQuaternion(transportQuat).normalize();
        binormals[i].crossVectors(upNormals[i], tangents[i]).normalize();
      }

      // 3. Loft continuous anatomical body skin + dorsal fin ribbon directly into GPU buffers
      const bPos = bodyGeo.getAttribute('position') as THREE.BufferAttribute;
      const fPos = finGeo.getAttribute('position') as THREE.BufferAttribute;

      for (let i = 0; i <= RINGS; i++) {
        const u = i / RINGS;
        const neckEnv = Math.sin(Math.min(1, u * 3.8) * (Math.PI / 2));
        const tailTaper = Math.pow(Math.max(0.035, 1 - u * 0.96), 0.72);
        const rBase = (0.28 + 0.25 * neckEnv) * tailTaper;

        const center = spinePoints[i];
        const norm = upNormals[i];
        const bnorm = binormals[i];

        for (let j = 0; j <= RADIAL; j++) {
          const theta = (j / RADIAL) * Math.PI * 2;
          const sinT = Math.sin(theta);
          const cosT = Math.cos(theta);

          // Reptilian cross-section: rounded muscular sides, subtle dorsal spine crest, flatter belly
          const dorsalCrest = sinT > 0.75 ? Math.pow((sinT - 0.75) / 0.25, 2) * 0.14 : 0;
          const bellyFlatten = sinT < -0.5 ? 0.82 : 1.0;

          const rx = cosT * rBase * 1.05;
          const ry = (sinT * bellyFlatten + dorsalCrest) * rBase * 0.92;

          const idx = i * (RADIAL + 1) + j;
          bPos.setXYZ(
            idx,
            center.x + bnorm.x * rx + norm.x * ry,
            center.y + bnorm.y * rx + norm.y * ry,
            center.z + bnorm.z * rx + norm.z * ry,
          );
        }

        // Continuous jagged golden dorsal flame fin along the spine
        const serr = (Math.sin(u * 140) * 0.5 + 0.5) * 0.65 + 0.35;
        const finHeight = rBase * (i < 18 ? 1.55 : 1.15) * serr;
        const baseOffset = rBase * 0.86;
        fPos.setXYZ(
          i * 2,
          center.x + norm.x * baseOffset,
          center.y + norm.y * baseOffset,
          center.z + norm.z * baseOffset,
        );
        fPos.setXYZ(
          i * 2 + 1,
          center.x + norm.x * (baseOffset + finHeight) - tangents[i].x * finHeight * 0.35,
          center.y + norm.y * (baseOffset + finHeight) - tangents[i].y * finHeight * 0.35,
          center.z + norm.z * (baseOffset + finHeight) - tangents[i].z * finHeight * 0.35,
        );
      }

      bPos.needsUpdate = true;
      fPos.needsUpdate = true;
      bodyGeo.computeVertexNormals();
      finGeo.computeVertexNormals();

      // 4. Orient Sculpted Dragon Head cleanly at spine start
      headGroup.position.copy(spinePoints[0]);
      headGroup.up.copy(upNormals[0]);
      headGroup.lookAt(lookTarget.copy(spinePoints[0]).add(tangents[0]));
      headGroup.scale.setScalar(0.68);
      lowerJaw.rotation.x = 0.26 + Math.sin(simTime * 2.1) * 0.08;

      dragonAuraLight.position.set(spinePoints[0].x, spinePoints[0].y, spinePoints[0].z + 1.4);

      // 5. Anchor 4 articulated limbs along body Bishop frames
      for (const limb of limbs) {
        const idx = limb.segIndex;
        limb.mesh.position.copy(spinePoints[idx]);
        limb.mesh.up.copy(upNormals[idx]);
        limb.mesh.lookAt(lookTarget.copy(spinePoints[idx]).add(tangents[idx]));
        limb.mesh.rotateX(Math.sin(simTime * 2.2 + limb.phase) * 0.3);
        limb.mesh.scale.setScalar(0.7);
      }

      // 6. Swirling golden embers & mountain clouds
      const ePosAttr = emberGeo.getAttribute('position') as THREE.BufferAttribute;
      const eArr = ePosAttr.array as Float32Array;
      for (let i = 0; i < EMBER_COUNT; i++) {
        const u = emberSeeds[i];
        const segIdx = Math.min(RINGS, Math.floor(u * RINGS));
        const anchor = spinePoints[segIdx];
        const orbitAngle = simTime * 1.05 + i * 0.7;
        const spread = 0.55 + (i % 5) * 0.42;
        eArr[i * 3] = anchor.x + Math.cos(orbitAngle) * spread;
        eArr[i * 3 + 1] =
          anchor.y + Math.sin(orbitAngle * 1.3) * spread + ((simTime * 0.38 + i) % 1.8) - 0.9;
        eArr[i * 3 + 2] = anchor.z + Math.sin(orbitAngle) * 0.85;
      }
      ePosAttr.needsUpdate = true;

      const cPosAttr = cloudGeo.getAttribute('position') as THREE.BufferAttribute;
      const cArr = cPosAttr.array as Float32Array;
      for (let i = 0; i < CLOUD_COUNT; i++) {
        const bx = cloudBase[i * 3];
        const by = cloudBase[i * 3 + 1];
        cArr[i * 3] = bx + Math.sin(simTime * 0.14 + i) * 0.65;
        cArr[i * 3 + 1] = by - smoothScrollP * 0.4 + Math.cos(simTime * 0.18 + i) * 0.18;
      }
      cPosAttr.needsUpdate = true;

      composer.render();
    };

    const animate = () => {
      timer.update();
      renderFrame(timer.getDelta());
    };

    renderFrame(0.016);
    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', handlePointer);
      window.removeEventListener('resize', handleResize);
      reduceMotionQuery?.removeEventListener?.('change', handleMotionChange);
      metaObserver.disconnect();

      bodyGeo.dispose();
      finGeo.dispose();
      fgMountainGeo.dispose();
      bgMountainGeo.dispose();
      emberGeo.dispose();
      cloudGeo.dispose();

      headGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) obj.geometry.dispose();
      });
      limbs.forEach((l) =>
        l.mesh.traverse((obj) => {
          if (obj instanceof THREE.Mesh) obj.geometry.dispose();
        }),
      );

      bodyScaleMat.dispose();
      goldMat.dispose();
      dorsalFinMat.dispose();
      eyeGlowMat.dispose();
      pupilMat.dispose();
      terrainMat.dispose();
      emberMat.dispose();
      cloudMat.dispose();

      scaleTextures.colorMap.dispose();
      scaleTextures.bumpMap.dispose();
      scaleTextures.roughnessMap.dispose();
      glowTex.dispose();
      cloudTex.dispose();

      envRT.dispose();
      pmremGenerator.dispose();
      renderTarget.dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {!webglReady ? (
          <div className="w-full h-full bg-gradient-to-b from-[#07080d] via-[#0d1018] to-[#06070c]" />
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_24%_32%,rgba(7,8,13,0.42),transparent_62%)]"
      />

      <button
        type="button"
        onClick={() => setUserPaused((p) => !p)}
        id="dragon-motion-toggle"
        aria-label={userPaused ? 'Play 3D sky dragon motion' : 'Pause 3D sky dragon motion'}
        className="fixed bottom-4 right-4 z-40 hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full luxury-glass-card text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)] transition-colors"
      >
        <Sparkles className="w-3 h-3 text-[var(--accent-gold)]" aria-hidden="true" />
        <span>Dragon: {userPaused ? 'Paused' : 'Gliding'}</span>
        {userPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
      </button>
    </>
  );
};
