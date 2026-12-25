import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { BrandWorldKey } from '../data/seoPages';

const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uTravel;
  uniform float uPixelRatio;
  uniform float uLightMix;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aDarkColor;
  attribute vec3 aLightColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float zSpan = 104.0;
    float wrappedZ = mod(pos.z + uTravel + 92.0, zSpan) - 92.0;
    pos.z = wrappedZ;

    float angle = uTime * 0.014 + (wrappedZ * 0.0028);
    float s = sin(angle);
    float c = cos(angle);
    pos.xy = mat2(c, -s, s, c) * pos.xy;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = -mvPosition.z;
    float ptSize = (aScale * uPixelRatio) * (19.0 / max(depth, 3.0));
    gl_PointSize = clamp(ptSize, 1.0, 7.0);

    float farFade = smoothstep(-92.0, -38.0, wrappedZ);
    float nearFade = 1.0 - smoothstep(1.0, 11.0, wrappedZ);
    float twinkle = 0.78 + 0.22 * sin(uTime * 1.35 + aPhase);

    vColor = mix(aDarkColor, aLightColor, uLightMix);
    vAlpha = farFade * nearFade * twinkle;
  }
`;

const STAR_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float spark = pow(smoothstep(0.5, 0.05, d), 1.8);
    gl_FragColor = vec4(vColor, spark * vAlpha * uOpacity);
  }
`;

// Authentic Brand-World Palettes — Default ESMORA matches the real Brushed Titanium + Jewel Fuchsia-Rose logo
const BRAND_PALETTES: Record<
  BrandWorldKey,
  { fold: number; emissive: number; specularRim: number; keyLight: number; rimLight: number }
> = {
  esmora: {
    fold: 0xe61c7c,
    emissive: 0xc81268,
    specularRim: 0xffcce6,
    keyLight: 0xffeef6,
    rimLight: 0xf43f94,
  },
  twinsled: {
    fold: 0xff2a85,
    emissive: 0xd91668,
    specularRim: 0xd8f4ff,
    keyLight: 0xf4f8ff,
    rimLight: 0x38bdf8,
  },
  tugonx: {
    fold: 0xff4500,
    emissive: 0xd63600,
    specularRim: 0xffd2b3,
    keyLight: 0xfff4eb,
    rimLight: 0xff6b2c,
  },
  chetrefyl: {
    fold: 0xc88a52,
    emissive: 0x8f592a,
    specularRim: 0xf7e7d4,
    keyLight: 0xfff8ee,
    rimLight: 0xd49b66,
  },
  business: {
    fold: 0x0ea5e9,
    emissive: 0x0284c7,
    specularRim: 0xd4f3ff,
    keyLight: 0xf2faff,
    rimLight: 0x10b981,
  },
};

// Procedural 512x512 Brushed Satin Titanium + Pearl Rose-Chrome Wingtip PBR Textures
function createBrushedTitaniumMaps(): {
  albedoDark: THREE.CanvasTexture;
  albedoLight: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;

  const makeAlbedo = (isLight: boolean) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // U runs from folded spine (left = 0) to needle wingtip (right = 1)
      const grad = ctx.createLinearGradient(0, 0, size, 0);
      if (isLight) {
        grad.addColorStop(0.0, '#1f1924');
        grad.addColorStop(0.22, '#3d3646');
        grad.addColorStop(0.55, '#726b7c');
        grad.addColorStop(0.78, '#b58ca4');
        grad.addColorStop(0.93, '#e89ec2');
        grad.addColorStop(1.0, '#ffd4ea');
      } else {
        grad.addColorStop(0.0, '#2a2230');
        grad.addColorStop(0.2, '#4e4858');
        grad.addColorStop(0.52, '#8b8596');
        grad.addColorStop(0.76, '#c79cb5');
        grad.addColorStop(0.92, '#f2a4ca');
        grad.addColorStop(1.0, '#ffe0f0');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Subtle vertical bevel darkening toward inner/outer edges (V = 0 and V = 1)
      const vGrad = ctx.createLinearGradient(0, 0, 0, size);
      vGrad.addColorStop(0.0, 'rgba(18, 12, 22, 0.34)');
      vGrad.addColorStop(0.22, 'rgba(255, 255, 255, 0.08)');
      vGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
      vGrad.addColorStop(0.78, 'rgba(255, 255, 255, 0.04)');
      vGrad.addColorStop(1.0, 'rgba(18, 12, 22, 0.38)');
      ctx.fillStyle = vGrad;
      ctx.fillRect(0, 0, size, size);

      // Authentic horizontal brushed-metal micro-streaks
      for (let i = 0; i < 1400; i++) {
        const y = (i * 137.5) % size;
        const alpha = 0.025 + ((i * 29) % 100) / 1600;
        ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(12,8,16,${alpha})`;
        ctx.fillRect(0, y, size, 1);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  };

  const makeBrushGray = (base: number, variance: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = `rgb(${base},${base},${base})`;
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 1800; i++) {
        const y = (i * 73.13) % size;
        const delta = Math.sin(i * 1.9) * variance;
        const v = Math.max(0, Math.min(255, Math.round(base + delta)));
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(0, y, size, 1);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  };

  return {
    albedoDark: makeAlbedo(false),
    albedoLight: makeAlbedo(true),
    roughness: makeBrushGray(66, 26),
    bump: makeBrushGray(128, 42),
  };
}

// Bespoke Studio Softbox Reflection Rig (Automotive/Jewelry Lightformers for Crisp Curved Speculars)
function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0910);

  const addPanel = (
    w: number,
    h: number,
    color: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
    return { geo, mat };
  };

  const disposables = [
    // Overhead cool-silver gallery strip (creates long gliding highlight across titanium wings)
    addPanel(16, 4.5, 0xffffff, [0, 9.5, 4]),
    // Upper-left crisp pearl softbox
    addPanel(10, 9, 0xffeef7, [-9.5, 4.5, 6]),
    // Right jewel fuchsia-rose sculptural reflection panel
    addPanel(11, 10, 0xff3b94, [10, 1.2, 5.5]),
    // Lower-right soft blush-chrome fill panel
    addPanel(12, 5, 0xf7a8ce, [4, -8.5, 5]),
    // Rear rim strip for crisp silhouette separation during 3D rotation
    addPanel(14, 6, 0x9b8db8, [-5, 2, -10]),
  ];

  const target = pmrem.fromScene(envScene, 0.035);
  disposables.forEach(({ geo, mat }) => {
    geo.dispose();
    mat.dispose();
  });
  pmrem.dispose();
  return target;
}

interface WingSpec {
  outer: [number, number, number][];
  inner: [number, number, number][];
  thickness: number;
  camber: number;
  segsU?: number;
  segsV?: number;
}

// Parametric Closed-Manifold Sculpted Airfoil Ribbon Lofting (Knife-Edge Wingtips + True 3D Camber!)
function buildLoftedWing(spec: WingSpec): THREE.BufferGeometry {
  const segsU = spec.segsU ?? 44;
  const segsV = spec.segsV ?? 18;
  const outerCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(...spec.outer[0]),
    new THREE.Vector3(...spec.outer[1]),
    new THREE.Vector3(...spec.outer[2]),
    new THREE.Vector3(...spec.outer[3])
  );
  const innerCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(...spec.inner[0]),
    new THREE.Vector3(...spec.inner[1]),
    new THREE.Vector3(...spec.inner[2]),
    new THREE.Vector3(...spec.inner[3])
  );

  const ringStride = segsV + 1;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pOuter = new THREE.Vector3();
  const pInner = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const halfChord = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const pt = new THREE.Vector3();

  for (let i = 0; i <= segsU; i++) {
    const t = i / segsU;
    outerCurve.getPoint(t, pOuter);
    innerCurve.getPoint(t, pInner);

    mid.addVectors(pOuter, pInner).multiplyScalar(0.5);
    halfChord.subVectors(pOuter, pInner).multiplyScalar(0.5);

    // Local forward surface normal derived from sweep tangent × chord
    const tNext = Math.min(1, t + 0.015);
    const tPrev = Math.max(0, t - 0.015);
    const mNext = outerCurve
      .getPoint(tNext)
      .add(innerCurve.getPoint(tNext))
      .multiplyScalar(0.5);
    const mPrev = outerCurve
      .getPoint(tPrev)
      .add(innerCurve.getPoint(tPrev))
      .multiplyScalar(0.5);
    tangent.subVectors(mNext, mPrev).normalize();

    normal.crossVectors(tangent, halfChord);
    if (normal.lengthSq() < 1e-6) {
      normal.set(0, 0, 1);
    } else {
      normal.normalize();
      if (normal.z < 0) normal.negate();
    }

    // Taper smoothly at the spine root (t→0) and razor-thin knife edge at the tip (t→1)
    const rootEase = Math.min(1, t / 0.1);
    const tipEase = Math.max(0.008, Math.pow(Math.max(0, 1 - t), 0.72));
    const localHalfThick = spec.thickness * (0.28 + 0.72 * rootEase) * tipEase;
    const localCamber = spec.camber * Math.sin(t * Math.PI);

    for (let j = 0; j <= segsV; j++) {
      const vFrac = j / segsV;
      const theta = vFrac * Math.PI * 2;
      const s = Math.cos(theta); // +1 = outer edge, -1 = inner edge
      const w = Math.sin(theta); // +1 = front face, -1 = back face

      // Lenticular aerospace blade cross-section: crisp sculpted edges + arched metallic crown
      const edgeProfile = Math.sign(w) * Math.pow(Math.abs(w), 0.78);
      const archOffset = localCamber * (1 - s * s);
      const depthOffset = edgeProfile * localHalfThick + archOffset;

      pt.copy(mid)
        .addScaledVector(halfChord, s)
        .addScaledVector(normal, depthOffset);

      positions.push(pt.x, pt.y, pt.z);
      // Map UV cleanly so brushed steel runs along t and soft edge shading wraps symmetrically
      uvs.push(t, (s + 1) * 0.5);
    }
  }

  for (let i = 0; i < segsU; i++) {
    for (let j = 0; j < segsV; j++) {
      const a = i * ringStride + j;
      const b = (i + 1) * ringStride + j;
      const c = (i + 1) * ringStride + (j + 1);
      const d = i * ringStride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  // Watertight outward-facing root cap at t = 0
  const rootCenterIdx = positions.length / 3;
  outerCurve.getPoint(0, pOuter);
  innerCurve.getPoint(0, pInner);
  mid.addVectors(pOuter, pInner).multiplyScalar(0.5);
  positions.push(mid.x, mid.y, mid.z);
  uvs.push(0, 0.5);
  for (let j = 0; j < segsV; j++) {
    indices.push(rootCenterIdx, j + 1, j);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Sculpted ESMORA "E" — Faithful 3-Wing Folded Titanium Architecture + Liquid Magenta Inner Folds
function buildEsmoraSculptureGeometries(): {
  titaniumWings: THREE.BufferGeometry[];
  anodizedFolds: THREE.BufferGeometry[];
  specularFilaments: THREE.TubeGeometry[];
} {
  // 1. TOP SAIL WING (Tallest, dramatic sweeping crown to razor upper-right point)
  const topWing = buildLoftedWing({
    outer: [
      [-1.12, -0.34, -0.1],
      [-0.98, 0.78, -0.02],
      [-0.14, 1.22, 0.08],
      [1.22, 1.24, 0.14],
    ],
    inner: [
      [-1.04, -0.44, -0.06],
      [-0.64, 0.34, 0.03],
      [0.34, 0.44, 0.12],
      [1.22, 1.24, 0.14],
    ],
    thickness: 0.14,
    camber: 0.18,
  });

  // 2. CENTER LEAF WING (Shorter, tucked gracefully forward-upward)
  const centerWing = buildLoftedWing({
    outer: [
      [-1.1, -0.5, 0.06],
      [-0.76, 0.22, 0.24],
      [0.06, 0.36, 0.26],
      [0.78, 0.3, 0.16],
    ],
    inner: [
      [-1.04, -0.6, 0.08],
      [-0.52, -0.24, 0.2],
      [0.2, -0.14, 0.22],
      [0.78, 0.3, 0.16],
    ],
    thickness: 0.13,
    camber: 0.15,
  });

  // 3. BOTTOM COUNTER-SWEEP WING (Continuous rounded C-spine looping into sweeping lower-right tail)
  const bottomWing = buildLoftedWing({
    outer: [
      [-1.06, -0.48, 0.08],
      [-0.62, -0.44, 0.13],
      [0.08, -0.7, 0.14],
      [1.1, -1.08, 0.06],
    ],
    inner: [
      [-1.14, -0.64, -0.02],
      [-0.98, -1.22, -0.08],
      [0.12, -1.24, -0.04],
      [1.1, -1.08, 0.06],
    ],
    thickness: 0.14,
    camber: 0.16,
  });

  // 4. ANODIZED FUCHSIA-ROSE INNER FOLDS (Exact crevices & bevel walls from esmora-e-3d.webp!)
  // 4a. Left-upper inner crimson-rose fold tucked along the Top Sail arch
  const topInnerFold = buildLoftedWing({
    outer: [
      [-1.18, -0.34, -0.14],
      [-1.04, 0.56, -0.1],
      [-0.3, 0.68, -0.04],
      [0.98, 1.0, 0.04],
    ],
    inner: [
      [-1.1, -0.46, -0.1],
      [-0.7, 0.16, -0.06],
      [0.24, 0.32, 0.02],
      [0.98, 1.0, 0.04],
    ],
    thickness: 0.085,
    camber: 0.06,
    segsU: 36,
    segsV: 14,
  });

  // 4b. Iconic glowing anodized magenta bevel scoop right below the Center Leaf Wing
  const centerUnderFold = buildLoftedWing({
    outer: [
      [-1.02, -0.54, 0.1],
      [-0.46, -0.24, 0.21],
      [0.22, -0.15, 0.22],
      [0.76, 0.28, 0.15],
    ],
    inner: [
      [-0.96, -0.62, 0.08],
      [-0.36, -0.44, 0.17],
      [0.34, -0.34, 0.17],
      [0.76, 0.28, 0.15],
    ],
    thickness: 0.095,
    camber: 0.09,
    segsU: 36,
    segsV: 14,
  });

  // 4c. Lower S-ribbon fold bridging the spine into the bottom counter-sweep
  const bottomInnerFold = buildLoftedWing({
    outer: [
      [-1.02, -0.44, 0.16],
      [-0.52, -0.39, 0.24],
      [0.06, -0.66, 0.22],
      [0.92, -1.04, 0.09],
    ],
    inner: [
      [-1.04, -0.56, 0.13],
      [-0.56, -0.54, 0.19],
      [0.04, -0.82, 0.17],
      [0.92, -1.04, 0.09],
    ],
    thickness: 0.072,
    camber: 0.07,
    segsU: 34,
    segsV: 12,
  });

  // 5. Razor-fine white-rose specular rim filaments catching light on the iconic curved folds
  const centerFilamentCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.78, -0.5, 0.17),
    new THREE.Vector3(-0.28, -0.42, 0.25),
    new THREE.Vector3(0.32, -0.32, 0.25),
    new THREE.Vector3(0.74, 0.25, 0.18)
  );
  const topCreaseCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-1.14, -0.24, -0.08),
    new THREE.Vector3(-1.02, 0.34, -0.02),
    new THREE.Vector3(-0.68, 0.64, 0.03),
    new THREE.Vector3(-0.18, 0.52, 0.07)
  );
  const specularFilaments = [
    new THREE.TubeGeometry(centerFilamentCurve, 40, 0.013, 8, false),
    new THREE.TubeGeometry(topCreaseCurve, 32, 0.011, 8, false),
  ];

  return {
    titaniumWings: [topWing, centerWing, bottomWing],
    anodizedFolds: [topInnerFold, centerUnderFold, bottomInnerFold],
    specularFilaments,
  };
}

export function QuantumReactorCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEndDevice =
      (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) ||
      (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2);

    if (lowEndDevice) return;

    const isMobile = () => window.innerWidth < 768;
    const isTablet = () => window.innerWidth >= 768 && window.innerWidth < 1024;
    const isDesktop = () => window.innerWidth >= 1024;

    const getDprCap = () => {
      const w = window.innerWidth;
      if (w < 768) return 1.25;
      if (w < 1024) return 1.35;
      if (w >= 1920) return 1.35;
      return 1.5;
    };

    const getSculptureScale = () => {
      const w = window.innerWidth;
      if (w < 768) return Math.max(0.62, Math.min(0.8, w / 490));
      if (w < 1024) return 0.86;
      if (w >= 2200) return 1.12;
      return 1.02;
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, getDprCap());
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      140
    );
    camera.position.set(0, 0, 8.8);

    // Custom Studio Softbox Reflections (Crisp automotive brushed-titanium highlights!)
    const envTarget = buildStudioEnvironment(renderer);
    scene.environment = envTarget.texture;

    // Precision 3-Point Studio Lighting Rig
    const keyLight = new THREE.DirectionalLight(0xffeef6, 2.4);
    keyLight.position.set(4.5, 6.5, 8.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd8d2e8, 1.0);
    fillLight.position.set(-6.0, 2.0, 5.0);
    scene.add(fillLight);

    const accentLight = new THREE.PointLight(0xf43f94, 24, 24);
    accentLight.position.set(3.2, -0.8, 5.2);
    scene.add(accentLight);

    const rimLight = new THREE.PointLight(0xff80be, 14, 22);
    rimLight.position.set(-4.2, 2.8, -3.5);
    scene.add(rimLight);

    const getDesktopAnchorX = () => {
      const fovRad = (camera.fov * Math.PI) / 180;
      const visibleH = 2 * Math.tan(fovRad / 2) * camera.position.z;
      const visibleW = visibleH * camera.aspect;
      return Math.min(visibleW * 0.22, 2.8);
    };
    let desktopAnchorX = getDesktopAnchorX();

    // 1. SCULPTED LUXURY BRUSHED-TITANIUM & ANODIZED FUCHSIA-ROSE "E" MONOLITH
    const monolithGroup = new THREE.Group();
    monolithGroup.scale.setScalar(getSculptureScale());
    monolithGroup.position.set(isDesktop() ? desktopAnchorX : 0, isDesktop() ? 0.12 : -0.15, 0);
    scene.add(monolithGroup);

    const maps = createBrushedTitaniumMaps();
    const { titaniumWings, anodizedFolds, specularFilaments } =
      buildEsmoraSculptureGeometries();

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xffffff),
      map: maps.albedoDark,
      roughnessMap: maps.roughness,
      bumpMap: maps.bump,
      bumpScale: 0.008,
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.68,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.55,
      emissive: new THREE.Color(0x160914),
      emissiveIntensity: 0.22,
    });

    const foldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(BRAND_PALETTES.esmora.fold),
      roughnessMap: maps.roughness,
      metalness: 0.84,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.35,
      iridescenceIOR: 1.35,
      emissive: new THREE.Color(BRAND_PALETTES.esmora.emissive),
      emissiveIntensity: 0.65,
      envMapIntensity: 1.5,
    });

    const filamentMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(BRAND_PALETTES.esmora.specularRim),
      transparent: true,
      opacity: 0.9,
    });

    titaniumWings.forEach((geo) => {
      monolithGroup.add(new THREE.Mesh(geo, titaniumMat));
    });
    anodizedFolds.forEach((geo) => {
      monolithGroup.add(new THREE.Mesh(geo, foldMat));
    });
    specularFilaments.forEach((geo) => {
      monolithGroup.add(new THREE.Mesh(geo, filamentMat));
    });

    // Ultra-Fine Architectural Hairline Compass Ring
    const compassGeo = new THREE.TorusGeometry(2.12, 0.006, 8, isMobile() ? 48 : 96);
    const compassMat = new THREE.MeshStandardMaterial({
      color: BRAND_PALETTES.esmora.fold,
      metalness: 0.9,
      roughness: 0.22,
      emissive: BRAND_PALETTES.esmora.fold,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.36,
    });
    const compassRing = new THREE.Mesh(compassGeo, compassMat);
    compassRing.rotation.x = Math.PI * 0.42;
    compassRing.rotation.y = -Math.PI * 0.14;
    monolithGroup.add(compassRing);

    // 2. DEEP HORIZON PERSPECTIVE RINGS (Subtle architectural infinity)
    const horizonGroup = new THREE.Group();
    scene.add(horizonGroup);

    const horizonRingGeo = new THREE.TorusGeometry(1, 0.0028, 6, isMobile() ? 40 : 72);
    const horizonConfigs = [
      { radius: 9.5, z: -18, opacity: 0.1 },
      { radius: 16.0, z: -38, opacity: 0.075 },
      { radius: 24.0, z: -62, opacity: 0.05 },
    ];
    const horizonMats: THREE.MeshBasicMaterial[] = [];
    horizonConfigs.forEach((cfg) => {
      const mat = new THREE.MeshBasicMaterial({
        color: BRAND_PALETTES.esmora.fold,
        transparent: true,
        opacity: cfg.opacity,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(horizonRingGeo, mat);
      ring.scale.setScalar(cfg.radius);
      ring.position.z = cfg.z;
      horizonGroup.add(ring);
      horizonMats.push(mat);
    });

    // 3. 100% GPU GLSL INFINITE-DEPTH FIELD
    const particleCount = isMobile() ? 140 : isTablet() ? 250 : 460;
    const pPositions = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    const pPhases = new Float32Array(particleCount);
    const pDarkColors = new Float32Array(particleCount * 3);
    const pLightColors = new Float32Array(particleCount * 3);

    const cDark1 = new THREE.Color(0xf796c4);
    const cDark2 = new THREE.Color(0xf5f3f0);
    const cDark3 = new THREE.Color(0xc2b8d4);

    const cLight1 = new THREE.Color(0xb8145e);
    const cLight2 = new THREE.Color(0x4b4656);
    const cLight3 = new THREE.Color(0x8c7b96);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.2 + Math.pow(Math.random(), 0.75) * 21.0;
      const angle = Math.random() * Math.PI * 2;
      pPositions[i3] = Math.cos(angle) * radius;
      pPositions[i3 + 1] = Math.sin(angle) * radius;
      pPositions[i3 + 2] = Math.random() * 104.0 - 92.0;

      pScales[i] = 0.6 + Math.pow(Math.random(), 2.0) * 1.85;
      pPhases[i] = Math.random() * Math.PI * 2;

      const dc = i % 5 === 0 ? cDark2 : i % 3 === 0 ? cDark3 : cDark1;
      pDarkColors[i3] = dc.r;
      pDarkColors[i3 + 1] = dc.g;
      pDarkColors[i3 + 2] = dc.b;

      const lc = i % 4 === 0 ? cLight2 : i % 3 === 0 ? cLight3 : cLight1;
      pLightColors[i3] = lc.r;
      pLightColors[i3 + 1] = lc.g;
      pLightColors[i3 + 2] = lc.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('aScale', new THREE.BufferAttribute(pScales, 1));
    pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhases, 1));
    pGeo.setAttribute('aDarkColor', new THREE.BufferAttribute(pDarkColors, 3));
    pGeo.setAttribute('aLightColor', new THREE.BufferAttribute(pLightColors, 3));

    const starUniforms = {
      uTime: { value: 0 },
      uTravel: { value: 0 },
      uPixelRatio: { value: dpr },
      uLightMix: { value: 0 },
      uOpacity: { value: 0.7 },
    };

    const starMat = new THREE.ShaderMaterial({
      uniforms: starUniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(pGeo, starMat));

    // Smooth Target Brand-World Colors (Chameleon Morphing!)
    const targetFold = new THREE.Color(BRAND_PALETTES.esmora.fold);
    const targetEmissive = new THREE.Color(BRAND_PALETTES.esmora.emissive);
    const targetSpecRim = new THREE.Color(BRAND_PALETTES.esmora.specularRim);
    const targetKey = new THREE.Color(BRAND_PALETTES.esmora.keyLight);
    const targetRim = new THREE.Color(BRAND_PALETTES.esmora.rimLight);

    const applySceneTheme = (mode: string) => {
      const isLight = mode === 'light';
      starUniforms.uLightMix.value = isLight ? 1.0 : 0.0;
      starUniforms.uOpacity.value = isLight ? 0.32 : 0.7;
      starMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      starMat.needsUpdate = true;

      if (isLight) {
        titaniumMat.map = maps.albedoLight;
        titaniumMat.envMapIntensity = 1.45;
        titaniumMat.emissiveIntensity = 0.08;
        foldMat.emissiveIntensity = 0.42;
        keyLight.intensity = 2.6;
        compassMat.opacity = 0.34;
        renderer.toneMappingExposure = 1.12;
      } else {
        titaniumMat.map = maps.albedoDark;
        titaniumMat.envMapIntensity = 1.65;
        titaniumMat.emissiveIntensity = 0.22;
        foldMat.emissiveIntensity = 0.7;
        keyLight.intensity = 2.4;
        compassMat.opacity = 0.4;
        renderer.toneMappingExposure = 1.2;
      }
      titaniumMat.needsUpdate = true;
    };

    applySceneTheme(document.documentElement.dataset.theme || 'dark');

    // Cached Scroll Bounds (Zero forced reflow inside rAF!)
    let cachedMaxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const updateScrollBounds = () => {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateScrollBounds)
        : null;
    resizeObserver?.observe(document.body);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let currentScrollY = window.scrollY;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let isHidden = document.hidden;
    let contextLost = false;
    let travelOffset = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const y = window.scrollY;
      currentScrollY = y;
      const delta = Math.abs(y - lastScrollY);
      scrollVelocity = Math.min(1.4, scrollVelocity + delta * 0.004);
      lastScrollY = y;
    };

    const onThemeChange = (e: Event) => {
      const next = (e as CustomEvent<string>).detail;
      if (next === 'light' || next === 'dark') {
        applySceneTheme(next);
      }
    };

    const onBrandWorld = (e: Event) => {
      const key = (e as CustomEvent<BrandWorldKey>).detail;
      const pal = BRAND_PALETTES[key] ?? BRAND_PALETTES.esmora;
      targetFold.setHex(pal.fold);
      targetEmissive.setHex(pal.emissive);
      targetSpecRim.setHex(pal.specularRim);
      targetKey.setHex(pal.keyLight);
      targetRim.setHex(pal.rimLight);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      desktopAnchorX = getDesktopAnchorX();
      const nextDpr = Math.min(window.devicePixelRatio || 1, getDprCap());
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      starUniforms.uPixelRatio.value = nextDpr;
      monolithGroup.scale.setScalar(getSculptureScale());
      updateScrollBounds();
    };

    const onVisibility = () => {
      isHidden = document.hidden;
    };
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };

    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('esmora-theme', onThemeChange);
    window.addEventListener('esmora-brand-world', onBrandWorld);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (isHidden || contextLost) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;
      const step = dt * 60;
      const lerpAlpha = 1 - Math.pow(1 - 0.06, step);
      const colorLerp = 1 - Math.pow(1 - 0.08, step);

      mouse.x += (mouse.tx - mouse.x) * lerpAlpha;
      mouse.y += (mouse.ty - mouse.y) * lerpAlpha;
      scrollVelocity *= Math.pow(0.92, step);

      // Smooth Chameleon Brand-World Color Morphing
      foldMat.color.lerp(targetFold, colorLerp);
      foldMat.emissive.lerp(targetEmissive, colorLerp);
      filamentMat.color.lerp(targetSpecRim, colorLerp);
      keyLight.color.lerp(targetKey, colorLerp);
      accentLight.color.lerp(targetRim, colorLerp);
      rimLight.color.lerp(targetSpecRim, colorLerp);
      compassMat.color.lerp(targetFold, colorLerp);
      compassMat.emissive.lerp(targetFold, colorLerp);
      for (let i = 0; i < horizonMats.length; i++) {
        horizonMats[i].color.lerp(targetFold, colorLerp);
      }

      // Disciplined Scroll Positioning: Recedes subtly in text sections so typography stays crisp
      const scrollRatio = Math.min(1, currentScrollY / cachedMaxScroll);
      const inHero = Math.max(0, 1 - scrollRatio * 4.2);
      const targetX = isDesktop() ? desktopAnchorX + (1 - inHero) * 0.85 : 0;
      const targetY =
        (isDesktop() ? 0.14 - (1 - inHero) * 0.32 : -0.12) +
        (reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.08);
      const targetZ = -(1 - inHero) * 3.6;

      monolithGroup.position.x += (targetX - monolithGroup.position.x) * lerpAlpha;
      monolithGroup.position.y += (targetY - monolithGroup.position.y) * lerpAlpha;
      monolithGroup.position.z += (targetZ - monolithGroup.position.z) * lerpAlpha;

      const targetOpacity = 0.4 + inHero * 0.6;
      container.style.opacity = targetOpacity.toFixed(3);

      camera.position.x += (mouse.x * 0.24 - camera.position.x) * lerpAlpha;
      camera.position.y += (mouse.y * 0.16 - camera.position.y) * lerpAlpha;
      camera.lookAt(0, 0, -18);

      if (!reducedMotion) {
        // Heroic sculptural framing: iconic E silhouette stays always recognizable in Hero,
        // gliding through rich 3D parallax + full architectural orbit as the visitor scrolls!
        const targetRotY =
          Math.sin(elapsed * 0.55) * 0.44 + mouse.x * 0.36 + scrollRatio * Math.PI * 2.0;
        const targetRotX = Math.sin(elapsed * 0.72) * 0.1 - mouse.y * 0.22;
        const targetRotZ = Math.cos(elapsed * 0.48) * 0.04 + mouse.x * 0.06;

        monolithGroup.rotation.y += (targetRotY - monolithGroup.rotation.y) * lerpAlpha;
        monolithGroup.rotation.x += (targetRotX - monolithGroup.rotation.x) * lerpAlpha;
        monolithGroup.rotation.z += (targetRotZ - monolithGroup.rotation.z) * lerpAlpha;

        compassRing.rotation.z += (0.0035 + scrollVelocity * 0.01) * step;

        travelOffset += (2.6 + scrollVelocity * 13.5) * dt;
        starUniforms.uTime.value = elapsed;
        starUniforms.uTravel.value = travelOffset;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('esmora-theme', onThemeChange);
      window.removeEventListener('esmora-brand-world', onBrandWorld);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      envTarget.dispose();
      maps.albedoDark.dispose();
      maps.albedoLight.dispose();
      maps.roughness.dispose();
      maps.bump.dispose();
      titaniumWings.forEach((g) => g.dispose());
      anodizedFolds.forEach((g) => g.dispose());
      specularFilaments.forEach((g) => g.dispose());
      titaniumMat.dispose();
      foldMat.dispose();
      filamentMat.dispose();
      compassGeo.dispose();
      compassMat.dispose();
      horizonRingGeo.dispose();
      horizonMats.forEach((m) => m.dispose());
      pGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
