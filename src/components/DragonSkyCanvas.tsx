import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Pause, Play, Sparkles } from 'lucide-react';
import { getMetaContent, getResolvedTheme } from '../lib/theme';

function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 232, 168, 0.72)');
  grad.addColorStop(0.65, 'rgba(235, 178, 72, 0.2)');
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
  grad.addColorStop(0, 'rgba(215, 222, 238, 0.28)');
  grad.addColorStop(0.45, 'rgba(130, 145, 175, 0.14)');
  grad.addColorStop(1, 'rgba(20, 25, 38, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Computes the dragon's 3D sky path at time `t` and normalized scroll [0..1].
 * At scroll = 0 (Hero), the head frames prominently in the right sky (x~+2.1, y~+1.1)
 * while its S-coiled body sweeps gracefully behind the hero card and peaks.
 * As scroll advances (0 -> 1), the dragon glides across the screen from side to side down the pages.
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
  const swim = time * 1.45 - u * 8.4 + scrollP * 11.0;

  // Macro scroll flight path keeps dragon head well within visible viewport across all sections
  const macroHeadX = 2.15 * Math.cos(scrollP * Math.PI * 2.2) + heroWeight * 0.2;
  const macroHeadY = 1.05 * Math.cos(scrollP * Math.PI * 1.7) - Math.sin(scrollP * Math.PI * 0.8) * 0.35;

  // Iconic Chinese dragon serpentine trail behind head (u = 0 -> 1)
  const archX =
    -Math.sin(u * Math.PI * 2.15 + scrollP * 3.2) * (1.85 + u * 1.1) -
    u * 2.35 * Math.cos(scrollP * Math.PI * 1.9);

  const archY =
    Math.sin(u * Math.PI * 2.0) * 1.15 -
    u * 2.45 +
    Math.cos(swim) * (0.16 + u * 0.32);

  const archZ =
    Math.cos(u * Math.PI * 2.2 + scrollP * 2.5) * 1.15 - u * 2.2;

  const waveX = Math.sin(swim * 0.9) * (0.14 + u * 0.38);

  const x = macroHeadX + archX + waveX + pointerX * 0.32 * (1 - u * 0.55);
  const y = macroHeadY + archY + pointerY * 0.22 * (1 - u * 0.55);
  const z = archZ + 0.85;

  return target.set(x, y, z);
}

function buildDragonHead(
  ivoryMat: THREE.Material,
  goldMat: THREE.Material,
  eyeGlowMat: THREE.Material,
): { group: THREE.Group; lowerJaw: THREE.Group } {
  const group = new THREE.Group();

  // Armored cranium & ridged brow
  const skull = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.72, 1.18), ivoryMat);
  skull.position.set(0, 0.1, -0.1);
  group.add(skull);

  // Crown plate
  const crownPlate = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 6), goldMat);
  crownPlate.rotation.x = -Math.PI / 2.6;
  crownPlate.position.set(0, 0.45, -0.2);
  group.add(crownPlate);

  // Sculpted upper snout + tapered golden nose horn
  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.46, 1.24), ivoryMat);
  snout.position.set(0, 0.04, 0.86);
  group.add(snout);

  const snoutRidge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 1.05), goldMat);
  snoutRidge.position.set(0, 0.28, 0.82);
  group.add(snoutRidge);

  const noseHorn = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.62, 6), goldMat);
  noseHorn.rotation.x = Math.PI / 2.4;
  noseHorn.position.set(0, 0.18, 1.48);
  group.add(noseHorn);

  for (const side of [-1, 1]) {
    // Fierce flared golden brow crests
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.82), goldMat);
    brow.position.set(side * 0.4, 0.34, 0.24);
    brow.rotation.z = side * -0.28;
    brow.rotation.y = side * 0.2;
    group.add(brow);

    // Radiant molten-gold eye
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), eyeGlowMat);
    eye.position.set(side * 0.44, 0.2, 0.34);
    group.add(eye);

    // Armored cheek fins
    const cheekFin = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.85, 5), goldMat);
    cheekFin.rotation.x = -Math.PI / 2.25;
    cheekFin.rotation.z = side * -0.45;
    cheekFin.position.set(side * 0.56, 0.0, -0.35);
    group.add(cheekFin);

    // Sharp ivory fangs
    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 5), ivoryMat);
    fang.rotation.x = Math.PI;
    fang.position.set(side * 0.22, -0.2, 1.2);
    group.add(fang);

    // Swept Imperial Branched Antlers
    const antlerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.22, 0.38, -0.1),
      new THREE.Vector3(side * 0.44, 0.86, -0.78),
      new THREE.Vector3(side * 0.62, 1.24, -1.62),
      new THREE.Vector3(side * 0.38, 1.54, -2.3),
    ]);
    const antler = new THREE.Mesh(new THREE.TubeGeometry(antlerCurve, 20, 0.072, 7, false), goldMat);
    group.add(antler);

    const tineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.46, 0.88, -0.92),
      new THREE.Vector3(side * 0.8, 1.32, -1.18),
    ]);
    const tine = new THREE.Mesh(new THREE.TubeGeometry(tineCurve, 8, 0.045, 6, false), goldMat);
    group.add(tine);

    // Long flowing luminous golden whiskers
    const whiskerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.28, -0.02, 1.28),
      new THREE.Vector3(side * 0.92, 0.18, 1.58),
      new THREE.Vector3(side * 1.58, -0.28, 0.92),
      new THREE.Vector3(side * 1.95, 0.06, -0.05),
    ]);
    const whisker = new THREE.Mesh(
      new THREE.TubeGeometry(whiskerCurve, 22, 0.036, 6, false),
      eyeGlowMat,
    );
    group.add(whisker);
  }

  // Articulated lower jaw with golden chin crest & fangs
  const lowerJaw = new THREE.Group();
  lowerJaw.position.set(0, -0.18, 0.18);
  const jawBone = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 1.12), ivoryMat);
  jawBone.position.set(0, -0.08, 0.56);
  lowerJaw.add(jawBone);

  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.68, 5), goldMat);
  beard.rotation.x = Math.PI * 0.72;
  beard.position.set(0, -0.28, 0.78);
  lowerJaw.add(beard);

  for (const side of [-1, 1]) {
    const lFang = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.24, 5), ivoryMat);
    lFang.position.set(side * 0.18, 0.08, 0.98);
    lowerJaw.add(lFang);
  }
  lowerJaw.rotation.x = 0.28;
  group.add(lowerJaw);

  // Radiant golden mane halo framing the neck
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.95, 5), goldMat);
    spike.position.set(Math.cos(angle) * 0.58, Math.sin(angle) * 0.52, -0.58);
    spike.rotation.x = -Math.PI / 2.25;
    spike.rotation.z = angle - Math.PI / 2;
    group.add(spike);
  }

  return { group, lowerJaw };
}

function buildLimb(ivoryMat: THREE.Material, goldMat: THREE.Material, side: number): THREE.Group {
  const limb = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.44, 4, 6), ivoryMat);
  upper.position.set(side * 0.24, -0.22, 0.05);
  upper.rotation.z = side * 0.55;
  limb.add(upper);

  const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.4, 4, 6), ivoryMat);
  fore.position.set(side * 0.42, -0.52, 0.24);
  fore.rotation.x = 0.55;
  limb.add(fore);

  for (let c = -1; c <= 1; c++) {
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.28, 4), goldMat);
    claw.position.set(side * 0.42 + c * 0.08, -0.74, 0.44);
    claw.rotation.x = Math.PI * 0.68;
    limb.add(claw);
  }

  return limb;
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
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 0.05, 13.4);

    const renderTarget = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      samples: 4,
    });
    const composer = new EffectComposer(renderer, renderTarget);
    composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    composer.setSize(width, height);

    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.38, 0.42, 0.88);
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    // Lighting
    const ambient = new THREE.AmbientLight(0x364360, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff9eb, 2.7);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const goldRimLight = new THREE.DirectionalLight(0xf6c453, 3.1);
    goldRimLight.position.set(-7, -2, 5);
    scene.add(goldRimLight);

    const dragonAuraLight = new THREE.PointLight(0xffd166, 2.6, 14, 1.5);
    scene.add(dragonAuraLight);

    // Materials (Alabaster White Scale + Luminous Gold Trim)
    const ivoryMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbf9f3,
      roughness: 0.28,
      metalness: 0.12,
      clearcoat: 0.75,
      clearcoatRoughness: 0.22,
      emissive: 0xffe6ad,
      emissiveIntensity: 0.04,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5c351,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0xd97706,
      emissiveIntensity: 0.42,
    });

    const eyeGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfff5cc,
      emissive: 0xffcc48,
      emissiveIntensity: 2.2,
      roughness: 0.1,
    });

    // Dense overlapping organic body (140 segments -> smooth continuous serpentine silhouette)
    const SEGMENTS = 140;

    // Stretched overlapping armored ellipsoid scales for continuous seamless serpent body
    const scaleGeo = new THREE.SphereGeometry(1, 14, 10);
    scaleGeo.scale(0.98, 0.86, 1.38);
    const bodyScales = new THREE.InstancedMesh(scaleGeo, ivoryMat, SEGMENTS);
    bodyScales.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(bodyScales);

    // Subtle metallic gold flank ridges instead of chunky gaps
    const ringGeo = new THREE.TorusGeometry(0.92, 0.085, 6, 14);
    const goldRings = new THREE.InstancedMesh(ringGeo, goldMat, SEGMENTS);
    goldRings.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(goldRings);

    const spineGeo = new THREE.ConeGeometry(0.24, 1.12, 4);
    spineGeo.translate(0, 0.96, 0);
    spineGeo.rotateX(-0.52);
    const dorsalSpines = new THREE.InstancedMesh(spineGeo, goldMat, SEGMENTS);
    dorsalSpines.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(dorsalSpines);

    const bellyGeo = new THREE.SphereGeometry(0.84, 10, 8);
    bellyGeo.scale(0.92, 0.34, 1.15);
    bellyGeo.translate(0, -0.68, 0);
    const bellyPlates = new THREE.InstancedMesh(bellyGeo, goldMat, SEGMENTS);
    bellyPlates.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(bellyPlates);

    const { group: headGroup, lowerJaw } = buildDragonHead(ivoryMat, goldMat, eyeGlowMat);
    scene.add(headGroup);

    const limbs = [
      { mesh: buildLimb(ivoryMat, goldMat, -1), segIndex: 24, phase: 0 },
      { mesh: buildLimb(ivoryMat, goldMat, 1), segIndex: 24, phase: Math.PI },
      { mesh: buildLimb(ivoryMat, goldMat, -1), segIndex: 78, phase: Math.PI },
      { mesh: buildLimb(ivoryMat, goldMat, 1), segIndex: 78, phase: 0 },
    ];
    limbs.forEach((l) => scene.add(l.mesh));

    // Distant hazy dark horizon peaks (pushed deeper into fog so silhouette feels organic, not geometric cones)
    const PEAK_COUNT = 28;
    const peakGeo = new THREE.ConeGeometry(1, 1, 7);
    const peakMat = new THREE.MeshStandardMaterial({
      color: 0x090b12,
      roughness: 0.96,
      metalness: 0.04,
      flatShading: true,
    });
    const mountainMesh = new THREE.InstancedMesh(peakGeo, peakMat, PEAK_COUNT);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < PEAK_COUNT; i++) {
      const t = i / (PEAK_COUNT - 1);
      const px = (t - 0.5) * 28;
      const edgeBoost = Math.pow(Math.abs(t - 0.5) * 2, 1.45);
      const ph = 1.9 + edgeBoost * 3.4 + ((i * 37) % 10) * 0.16;
      const pr = 1.9 + ((i * 19) % 7) * 0.35;
      const pz = -5.8 - (i % 4) * 1.6;
      dummy.position.set(px, -5.2 + ph * 0.4, pz);
      dummy.scale.set(pr, ph, pr * 0.85);
      dummy.rotation.y = i * 0.7;
      dummy.updateMatrix();
      mountainMesh.setMatrixAt(i, dummy.matrix);
    }
    mountainMesh.instanceMatrix.needsUpdate = true;
    scene.add(mountainMesh);

    // Floating Celestial Golden Embers
    const EMBER_COUNT = 240;
    const glowTex = createSoftGlowTexture();
    const emberGeo = new THREE.BufferGeometry();
    const emberPositions = new Float32Array(EMBER_COUNT * 3);
    const emberSeeds = new Float32Array(EMBER_COUNT * 3);
    for (let i = 0; i < EMBER_COUNT; i++) {
      emberSeeds[i * 3] = Math.random();
      emberSeeds[i * 3 + 1] = (Math.random() - 0.5) * 14;
      emberSeeds[i * 3 + 2] = (Math.random() - 0.5) * 6;
      emberPositions[i * 3] = emberSeeds[i * 3 + 1];
      emberPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      emberPositions[i * 3 + 2] = emberSeeds[i * 3 + 2];
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
    const emberMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTex,
      color: 0xffd770,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const emberPoints = new THREE.Points(emberGeo, emberMat);
    scene.add(emberPoints);

    // Soft Horizon Smoke Clouds
    const CLOUD_COUNT = 110;
    const cloudTex = createCloudTexture();
    const cloudGeo = new THREE.BufferGeometry();
    const cloudPos = new Float32Array(CLOUD_COUNT * 3);
    const cloudBase = new Float32Array(CLOUD_COUNT * 3);
    for (let i = 0; i < CLOUD_COUNT; i++) {
      const cx = (Math.random() - 0.5) * 24;
      const cy = -4.6 + Math.random() * 7.8;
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
      size: 4.5,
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
        scene.fog = new THREE.FogExp2(0x070910, 0.056);
        peakMat.color.setHex(0x090b12);
        cloudMat.color.setHex(0x9aa8c7);
        cloudMat.opacity = 0.34;
        bloomPass.strength = 0.38;
        ivoryMat.emissiveIntensity = 0.04;
      } else {
        scene.background = new THREE.Color(0xf6f1e5);
        scene.fog = new THREE.FogExp2(0xf4ede0, 0.045);
        peakMat.color.setHex(0xd6ccb6);
        cloudMat.color.setHex(0xffffff);
        cloudMat.opacity = 0.45;
        bloomPass.strength = 0.25;
        ivoryMat.emissiveIntensity = 0.05;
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

    const pCurr = new THREE.Vector3();
    const pNext = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();
    const basisObj = new THREE.Object3D();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const spinePoints: THREE.Vector3[] = Array.from(
      { length: SEGMENTS + 1 },
      () => new THREE.Vector3(),
    );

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

      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS;
        evaluateDragonPoint(u, simTime, smoothScrollP, smoothPointerX, smoothPointerY, spinePoints[i]);
      }

      for (let i = 0; i < SEGMENTS; i++) {
        const u = i / SEGMENTS;
        pCurr.copy(spinePoints[i]);
        pNext.copy(spinePoints[i + 1]);
        tangent.subVectors(pCurr, pNext).normalize();

        const neckEnv = Math.sin(Math.min(1, u * 3.5) * (Math.PI / 2));
        const tailTaper = Math.pow(Math.max(0.05, 1 - u * 0.95), 0.72);
        const radius = (0.26 + 0.26 * neckEnv) * tailTaper;

        basisObj.position.copy(pCurr);
        basisObj.up.copy(worldUp);
        lookTarget.copy(pCurr).add(tangent);
        basisObj.lookAt(lookTarget);

        // Continuous overlapping pearl scale segments
        basisObj.scale.set(radius, radius * 0.94, radius * 0.75);
        basisObj.updateMatrix();
        bodyScales.setMatrixAt(i, basisObj.matrix);

        basisObj.scale.set(radius * 0.98, radius * 0.9, radius * 0.68);
        basisObj.updateMatrix();
        goldRings.setMatrixAt(i, basisObj.matrix);

        const spineScale = radius * (i < 22 ? 1.28 : 0.95);
        basisObj.scale.set(spineScale, spineScale * 1.05, radius * 0.68);
        basisObj.updateMatrix();
        dorsalSpines.setMatrixAt(i, basisObj.matrix);

        basisObj.scale.set(radius * 0.85, radius * 0.85, radius * 0.72);
        basisObj.updateMatrix();
        bellyPlates.setMatrixAt(i, basisObj.matrix);
      }

      bodyScales.instanceMatrix.needsUpdate = true;
      goldRings.instanceMatrix.needsUpdate = true;
      dorsalSpines.instanceMatrix.needsUpdate = true;
      bellyPlates.instanceMatrix.needsUpdate = true;

      // Sculpted Dragon Head anchored to spine start
      pCurr.copy(spinePoints[0]);
      pNext.copy(spinePoints[3]);
      tangent.subVectors(pCurr, pNext).normalize();
      headGroup.position.copy(pCurr);
      headGroup.up.copy(worldUp);
      headGroup.lookAt(lookTarget.copy(pCurr).add(tangent));
      headGroup.scale.setScalar(0.68);
      lowerJaw.rotation.x = 0.24 + Math.sin(simTime * 2.2) * 0.08;

      dragonAuraLight.position.set(pCurr.x, pCurr.y, pCurr.z + 1.4);

      for (const limb of limbs) {
        const idx = limb.segIndex;
        pCurr.copy(spinePoints[idx]);
        pNext.copy(spinePoints[idx + 1]);
        tangent.subVectors(pCurr, pNext).normalize();
        limb.mesh.position.copy(pCurr);
        limb.mesh.up.copy(worldUp);
        limb.mesh.lookAt(lookTarget.copy(pCurr).add(tangent));
        limb.mesh.rotateX(Math.sin(simTime * 2.4 + limb.phase) * 0.32);
        limb.mesh.scale.setScalar(0.68);
      }

      const ePosAttr = emberGeo.getAttribute('position') as THREE.BufferAttribute;
      const eArr = ePosAttr.array as Float32Array;
      for (let i = 0; i < EMBER_COUNT; i++) {
        const u = emberSeeds[i * 3];
        const segIdx = Math.min(SEGMENTS - 1, Math.floor(u * SEGMENTS));
        const anchor = spinePoints[segIdx];
        const orbitAngle = simTime * 1.1 + i * 0.7;
        const spread = 0.6 + (i % 5) * 0.42;
        eArr[i * 3] = anchor.x + Math.cos(orbitAngle) * spread;
        eArr[i * 3 + 1] = anchor.y + Math.sin(orbitAngle * 1.3) * spread + ((simTime * 0.4 + i) % 1.8) - 0.9;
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

      scaleGeo.dispose();
      ringGeo.dispose();
      spineGeo.dispose();
      bellyGeo.dispose();
      peakGeo.dispose();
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

      ivoryMat.dispose();
      goldMat.dispose();
      eyeGlowMat.dispose();
      peakMat.dispose();
      emberMat.dispose();
      cloudMat.dispose();
      glowTex.dispose();
      cloudTex.dispose();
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
