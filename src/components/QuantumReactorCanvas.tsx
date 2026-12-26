import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface QuantumReactorCanvasProps {
  paused?: boolean;
}

const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uTravel;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  uniform float uLightMix;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aDarkColor;
  attribute vec3 aLightColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // 100% GPU infinite z-wrap cosmos (-92.0 -> +12.0 = 104 units of deep perspective!)
    float zSpan = 104.0;
    float wrappedZ = mod(pos.z + uTravel + 92.0, zSpan) - 92.0;
    pos.z = wrappedZ;

    // Subtle cosmic spiral drift proportional to depth
    float angle = uTime * 0.022 + (wrappedZ * 0.0038);
    float s = sin(angle);
    float c = cos(angle);
    pos.xy = mat2(c, -s, s, c) * pos.xy;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = -mvPosition.z;
    float ptSize = (aScale * uSizeScale * uPixelRatio) * (22.0 / max(depth, 2.8));
    gl_PointSize = clamp(ptSize, 1.2, 8.5);

    // Silky fade-in out of infinite distance & smooth exit before camera plane
    float farFade = smoothstep(-92.0, -40.0, wrappedZ);
    float nearFade = 1.0 - smoothstep(1.5, 11.5, wrappedZ);
    float twinkle = 0.74 + 0.26 * sin(uTime * 1.85 + aPhase);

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

    float core = smoothstep(0.5, 0.04, d);
    float spark = pow(core, 1.7);
    gl_FragColor = vec4(vColor, spark * vAlpha * uOpacity);
  }
`;

function createRadialTexture(stops: [number, string][]): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function QuantumReactorCanvas({ paused = false }: QuantumReactorCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.innerWidth < 768;
    const isTablet = () => window.innerWidth >= 768 && window.innerWidth < 1024;
    const isDesktop = () => window.innerWidth >= 1024;

    // Balanced HiDPI DPR Cap across Mobile, Tablet, Laptop, 2K & 4K (Crisp AND locked 60 FPS!)
    const getDprCap = () => {
      const w = window.innerWidth;
      if (w >= 3200) return 1.4;
      if (w >= 2200) return 1.55;
      if (w >= 1024) return 1.75;
      return 1.6;
    };

    const getCameraZ = () => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      if (aspect < 0.65) return 10.6; // Tall narrow phones (320-390px): full 3 rings stay inside screen!
      if (window.innerWidth < 768) return 10.0;
      if (window.innerWidth >= 2560) return 9.1;
      return 9.4;
    };

    const getReactorScale = () => {
      const w = window.innerWidth;
      if (w < 400) return 0.66;
      if (w < 768) return Math.max(0.66, Math.min(0.78, w / 520));
      if (w < 1024) return 0.85;
      if (w >= 3200) return 1.18; // 4K (3840px) monumental parity
      if (w >= 2200) return 1.1; // 2K (2560px) parity
      return 0.98;
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        stencil: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    let currentDpr = Math.min(window.devicePixelRatio || 1, getDprCap());
    renderer.setPixelRatio(currentDpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      145
    );
    camera.position.set(0, 0, getCameraZ());

    // Exact horizontal frustum at z=0 so 3D E framing aligns cleanly from 1024px -> 4K!
    const getDesktopAnchorX = () => {
      const fovRad = (camera.fov * Math.PI) / 180;
      const visibleH = 2 * Math.tan(fovRad / 2) * camera.position.z;
      const visibleW = visibleH * camera.aspect;
      const cap = window.innerWidth >= 2200 ? 3.45 : 2.95;
      return Math.min(visibleW * 0.215, cap);
    };

    let desktopAnchorX = getDesktopAnchorX();

    // Studio Lights
    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);

    const pinkLight = new THREE.PointLight(0xff2a7a, 30, 28);
    pinkLight.position.set(4, 3, 6);
    scene.add(pinkLight);

    const violetLight = new THREE.PointLight(0x9333ea, 22, 28);
    violetLight.position.set(-5, -2, 5);
    scene.add(violetLight);

    // =========================================================================
    // 1. DEEP COSMIC HORIZON NEBULA (Tight GPU Quad -> Low Alpha Overdraw)
    // =========================================================================
    const darkNebulaTex = createRadialTexture([
      [0.0, 'rgba(255, 42, 122, 0.22)'],
      [0.32, 'rgba(139, 92, 246, 0.14)'],
      [0.65, 'rgba(46, 16, 101, 0.08)'],
      [1.0, 'rgba(4, 2, 8, 0.0)'],
    ]);
    const lightNebulaTex = createRadialTexture([
      [0.0, 'rgba(255, 42, 122, 0.13)'],
      [0.34, 'rgba(139, 92, 246, 0.10)'],
      [0.68, 'rgba(224, 207, 244, 0.08)'],
      [1.0, 'rgba(248, 246, 250, 0.0)'],
    ]);
    const nebulaGeo = new THREE.PlaneGeometry(42, 32);
    const nebulaMat = new THREE.MeshBasicMaterial({
      map: darkNebulaTex,
      transparent: true,
      depthWrite: false,
      opacity: 1,
    });
    const nebulaMesh = new THREE.Mesh(nebulaGeo, nebulaMat);
    nebulaMesh.position.set(0, 0.5, -42);
    scene.add(nebulaMesh);

    // =========================================================================
    // 2. MASTER 3D E-LOGO REACTOR (Original Jewel Quality in Night & Day!)
    // =========================================================================
    const reactorGroup = new THREE.Group();
    reactorGroup.scale.setScalar(getReactorScale());
    reactorGroup.position.set(isDesktop() ? desktopAnchorX : 0, isDesktop() ? 0.2 : -0.25, 0);
    scene.add(reactorGroup);

    const darkAuraTex = createRadialTexture([
      [0.0, 'rgba(255, 42, 122, 0.30)'],
      [0.45, 'rgba(147, 51, 234, 0.13)'],
      [1.0, 'rgba(4, 2, 8, 0.0)'],
    ]);
    const lightAuraTex = createRadialTexture([
      [0.0, 'rgba(22, 10, 38, 0.14)'],
      [0.32, 'rgba(225, 29, 116, 0.16)'],
      [0.64, 'rgba(124, 58, 237, 0.08)'],
      [1.0, 'rgba(248, 246, 250, 0.0)'],
    ]);
    const auraGeo = new THREE.PlaneGeometry(6.0, 6.0);
    const auraMat = new THREE.MeshBasicMaterial({
      map: darkAuraTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    auraMesh.position.z = -1.1;
    reactorGroup.add(auraMesh);

    const logoGroup = new THREE.Group();
    reactorGroup.add(logoGroup);

    const texLoader = new THREE.TextureLoader();
    const logoTex = texLoader.load('/esmora-e-3d.webp');
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.generateMipmaps = true;
    logoTex.minFilter = THREE.LinearMipmapLinearFilter;
    logoTex.magFilter = THREE.LinearFilter;
    logoTex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());

    const planeGeo = new THREE.PlaneGeometry(3.2, 3.2);

    // Smooth anti-aliased alpha edges (no harsh 1-bit pixel stair-stepping!)
    const frontMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true,
      alphaTest: 0.005,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const frontMesh = new THREE.Mesh(planeGeo, frontMat);
    frontMesh.position.z = 0.14;
    frontMesh.renderOrder = 2;
    logoGroup.add(frontMesh);

    const backMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true,
      alphaTest: 0.005,
      depthWrite: false,
      side: THREE.BackSide,
      color: new THREE.Color(0xf7c2da),
    });
    const backMesh = new THREE.Mesh(planeGeo, backMat);
    backMesh.position.z = -0.14;
    backMesh.renderOrder = 2;
    logoGroup.add(backMesh);

    const sliceMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true,
      opacity: 0.9,
      alphaTest: 0.16,
      color: new THREE.Color(0xc42068),
      side: THREE.DoubleSide,
    });

    const sliceCount = isMobile() ? 6 : 10;
    for (let i = 0; i < sliceCount; i++) {
      const z = -0.10 + (i / (sliceCount - 1)) * 0.20;
      const slice = new THREE.Mesh(planeGeo, sliceMat);
      slice.position.z = z;
      slice.renderOrder = 1;
      logoGroup.add(slice);
    }

    // 3. Interlocking Gyroscopic Metallic Rings + Satellites
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xffd1e6,
      metalness: 0.86,
      roughness: 0.2,
      emissive: 0xff2a7a,
      emissiveIntensity: 0.38,
    });
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      metalness: 0.84,
      roughness: 0.24,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.3,
    });

    const ringSegs = isMobile() ? 52 : 84;

    const ring1Geo = new THREE.TorusGeometry(2.22, 0.019, 10, ringSegs);
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    reactorGroup.add(ring1);

    const satGeo = new THREE.SphereGeometry(0.072, 10, 10);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const sat1 = new THREE.Mesh(satGeo, satMat);
    sat1.position.set(2.22, 0, 0);
    ring1.add(sat1);

    const ring2Geo = new THREE.TorusGeometry(2.62, 0.015, 10, ringSegs);
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2);
    ring2.rotation.y = Math.PI * 0.42;
    reactorGroup.add(ring2);

    const sat2 = new THREE.Mesh(satGeo, satMat);
    sat2.position.set(0, 2.62, 0);
    ring2.add(sat2);

    const ring3Geo = new THREE.TorusGeometry(3.0, 0.011, 8, ringSegs);
    const ring3 = new THREE.Mesh(ring3Geo, ringMat1);
    ring3.rotation.x = -Math.PI * 0.24;
    ring3.rotation.y = Math.PI * 0.22;
    reactorGroup.add(ring3);

    const shockGeo = new THREE.RingGeometry(1.55, 1.68, 40);
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0xff5ca8,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockMesh = new THREE.Mesh(shockGeo, shockMat);
    reactorGroup.add(shockMesh);

    // =========================================================================
    // 4. DEEP INFINITY PERSPECTIVE HORIZON RINGS
    // =========================================================================
    const horizonGroup = new THREE.Group();
    scene.add(horizonGroup);

    const horizonRingGeo = new THREE.TorusGeometry(1, 0.0042, 6, isMobile() ? 40 : 72);
    const horizonMats: THREE.MeshBasicMaterial[] = [];
    const horizonRings: THREE.Mesh[] = [];
    const horizonConfigs = [
      { radius: 8.8, z: -14, opacity: 0.17, rotSpeed: 0.036 },
      { radius: 14.0, z: -28, opacity: 0.14, rotSpeed: -0.028 },
      { radius: 20.5, z: -46, opacity: 0.11, rotSpeed: 0.022 },
      { radius: 27.5, z: -68, opacity: 0.08, rotSpeed: -0.018 },
    ];

    horizonConfigs.forEach((cfg, idx) => {
      const mat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0xff2a7a : 0x9333ea,
        transparent: true,
        opacity: cfg.opacity,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(horizonRingGeo, mat);
      mesh.scale.setScalar(cfg.radius);
      mesh.position.z = cfg.z;
      mesh.rotation.x = 0.08 * (idx % 2 === 0 ? 1 : -1);
      horizonGroup.add(mesh);
      horizonMats.push(mat);
      horizonRings.push(mesh);
    });

    // =========================================================================
    // 5. 100% GPU GLSL INFINITE DEEP-SPACE STARFIELD
    // =========================================================================
    const particleCount = isMobile() ? 160 : isTablet() ? 280 : 520;
    const pPositions = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    const pPhases = new Float32Array(particleCount);
    const pDarkColors = new Float32Array(particleCount * 3);
    const pLightColors = new Float32Array(particleCount * 3);

    const cDarkPink = new THREE.Color(0xff3d8e);
    const cDarkWhite = new THREE.Color(0xfff2f9);
    const cDarkViolet = new THREE.Color(0xb875ff);
    const cDarkLilac = new THREE.Color(0xd8b4fe);

    const cDayRuby = new THREE.Color(0xe11d74);
    const cDayViolet = new THREE.Color(0x7c3aed);
    const cDayObsidian = new THREE.Color(0x3b1d5e);
    const cDayRose = new THREE.Color(0xc2145d);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.6 + Math.pow(Math.random(), 0.72) * 23.0;
      const angle = Math.random() * Math.PI * 2;
      pPositions[i3] = Math.cos(angle) * radius;
      pPositions[i3 + 1] = Math.sin(angle) * radius;
      pPositions[i3 + 2] = Math.random() * 104.0 - 92.0;

      pScales[i] = 0.7 + Math.pow(Math.random(), 1.85) * 2.1;
      pPhases[i] = Math.random() * Math.PI * 2;

      const dPick =
        i % 7 === 0 ? cDarkWhite : i % 4 === 0 ? cDarkLilac : i % 3 === 0 ? cDarkViolet : cDarkPink;
      pDarkColors[i3] = dPick.r;
      pDarkColors[i3 + 1] = dPick.g;
      pDarkColors[i3 + 2] = dPick.b;

      const lPick =
        i % 5 === 0 ? cDayObsidian : i % 3 === 0 ? cDayViolet : i % 2 === 0 ? cDayRuby : cDayRose;
      pLightColors[i3] = lPick.r;
      pLightColors[i3 + 1] = lPick.g;
      pLightColors[i3 + 2] = lPick.b;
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
      uPixelRatio: { value: currentDpr },
      uSizeScale: { value: isMobile() ? 1.08 : 1.0 },
      uLightMix: { value: 0 },
      uOpacity: { value: 0.92 },
    };

    const starMat = new THREE.ShaderMaterial({
      uniforms: starUniforms,
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(pGeo, starMat);
    scene.add(starField);

    // Live Day/Night Synchronization
    const applySceneTheme = (mode: string) => {
      const isLight = mode === 'light';
      starUniforms.uLightMix.value = isLight ? 1.0 : 0.0;
      starUniforms.uOpacity.value = isLight ? 0.52 : 0.92;
      starMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      starMat.needsUpdate = true;

      nebulaMat.map = isLight ? lightNebulaTex : darkNebulaTex;
      nebulaMat.needsUpdate = true;

      auraMat.map = isLight ? lightAuraTex : darkAuraTex;
      auraMat.needsUpdate = true;

      if (isLight) {
        ambient.intensity = 1.25;
        pinkLight.intensity = 24;
        violetLight.intensity = 18;
        ringMat1.color.setHex(0xd91664);
        ringMat1.emissive.setHex(0xff2a7a);
        ringMat1.emissiveIntensity = 0.25;
        ringMat1.metalness = 0.82;
        ringMat1.roughness = 0.18;
        ringMat2.color.setHex(0x6d28d9);
        ringMat2.emissive.setHex(0x7c3aed);
        ringMat2.emissiveIntensity = 0.2;
        ringMat2.metalness = 0.82;
        ringMat2.roughness = 0.2;
        satMat.color.setHex(0x120820);
        shockMat.color.setHex(0xd91664);
        shockMat.blending = THREE.NormalBlending;
        shockMat.needsUpdate = true;
        horizonMats.forEach((m, idx) => {
          m.color.setHex(idx % 2 === 0 ? 0xd91664 : 0x6d28d9);
          m.opacity = horizonConfigs[idx].opacity * 0.92;
        });
      } else {
        ambient.intensity = 1.1;
        pinkLight.intensity = 30;
        violetLight.intensity = 22;
        ringMat1.color.setHex(0xffd1e6);
        ringMat1.emissive.setHex(0xff2a7a);
        ringMat1.emissiveIntensity = 0.4;
        ringMat1.metalness = 0.86;
        ringMat1.roughness = 0.2;
        ringMat2.color.setHex(0xc084fc);
        ringMat2.emissive.setHex(0x7e22ce);
        ringMat2.emissiveIntensity = 0.32;
        ringMat2.metalness = 0.84;
        ringMat2.roughness = 0.24;
        satMat.color.setHex(0xffffff);
        shockMat.color.setHex(0xff5ca8);
        shockMat.blending = THREE.AdditiveBlending;
        shockMat.needsUpdate = true;
        horizonMats.forEach((m, idx) => {
          m.color.setHex(idx % 2 === 0 ? 0xff2a7a : 0x9333ea);
          m.opacity = horizonConfigs[idx].opacity * 1.18;
        });
      }
    };

    applySceneTheme(document.documentElement.dataset.theme || 'dark');

    // Cached Scroll Bounds (ZERO forced reflow inside requestAnimationFrame!)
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
    let spinImpulse = 0;
    let shockProgress = 1.5;
    let ringSpeedMult = 1.0;
    let isHidden = document.hidden;
    let contextLost = false;
    let travelOffset = 0;
    let slowFrameStreak = 0;

    const triggerShockwave = () => {
      shockProgress = 0;
      spinImpulse = Math.min(0.18, spinImpulse + 0.11);
      scrollVelocity = Math.max(scrollVelocity, 0.85);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const y = window.scrollY;
      currentScrollY = y;
      const delta = Math.abs(y - lastScrollY);
      scrollVelocity = Math.min(1.6, scrollVelocity + delta * 0.005);
      spinImpulse = Math.min(0.13, spinImpulse + delta * 0.00045);
      lastScrollY = y;
    };

    const onModeChange = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === 'web') {
        ringSpeedMult = 1.0;
        pinkLight.color.setHex(0xff2a7a);
        sliceMat.color.setHex(0xc42068);
      } else if (detail === 'mobile') {
        ringSpeedMult = 1.5;
        pinkLight.color.setHex(0xf472b6);
        sliceMat.color.setHex(0xdb2777);
      } else {
        ringSpeedMult = 0.9;
        pinkLight.color.setHex(0xc084fc);
        sliceMat.color.setHex(0x9333ea);
      }
      triggerShockwave();
    };

    const onThemeChange = (e: Event) => {
      const next = (e as CustomEvent<string>).detail;
      if (next === 'light' || next === 'dark') {
        applySceneTheme(next);
      }
    };

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
        camera.position.z = getCameraZ();
        camera.updateProjectionMatrix();
        desktopAnchorX = getDesktopAnchorX();
        currentDpr = Math.min(window.devicePixelRatio || 1, getDprCap());
        renderer.setPixelRatio(currentDpr);
        renderer.setSize(window.innerWidth, window.innerHeight);
        starUniforms.uPixelRatio.value = currentDpr;
        reactorGroup.scale.setScalar(getReactorScale());
        updateScrollBounds();
      });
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
    window.addEventListener('pointerdown', triggerShockwave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('esmora-mode', onModeChange);
    window.addEventListener('esmora-theme', onThemeChange);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (isHidden || contextLost || pausedRef.current) {
        lastTime = now;
        return;
      }

      const rawDtMs = now - lastTime;
      lastTime = now;

      // Adaptive GPU Frame-Time Governor: protects 60 FPS on weak iGPUs & 4K monitors
      if (rawDtMs > 24 && rawDtMs < 150 && currentDpr > 0.78) {
        slowFrameStreak++;
        if (slowFrameStreak >= 14) {
          slowFrameStreak = 0;
          currentDpr = Math.max(0.75, Number((currentDpr - 0.12).toFixed(2)));
          renderer.setPixelRatio(currentDpr);
          starUniforms.uPixelRatio.value = currentDpr;
        }
      } else if (rawDtMs <= 19) {
        slowFrameStreak = Math.max(0, slowFrameStreak - 1);
      }

      const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
      elapsed += dt;
      const step = dt * 60;
      const lerpAlpha = 1 - Math.pow(1 - 0.06, step);

      mouse.x += (mouse.tx - mouse.x) * lerpAlpha;
      mouse.y += (mouse.ty - mouse.y) * lerpAlpha;
      scrollVelocity *= Math.pow(0.92, step);
      spinImpulse *= Math.pow(0.94, step);

      if (shockProgress < 1.0) {
        shockProgress += 0.03 * step;
        const s = 1 + shockProgress * 2.5;
        shockMesh.scale.set(s, s, 1);
        shockMat.opacity = Math.max(0, (1 - shockProgress) * 0.72);
      } else {
        shockMat.opacity = 0;
      }

      const scrollRatio = currentScrollY / cachedMaxScroll;

      const targetX = isDesktop()
        ? Math.cos(scrollRatio * Math.PI * 2.1) * desktopAnchorX
        : Math.sin(scrollRatio * Math.PI * 2) * 0.42;
      const targetY = isDesktop()
        ? Math.sin(scrollRatio * Math.PI * 2.6) * 0.45 + 0.15
        : -0.22 + Math.sin(scrollRatio * Math.PI * 1.5) * 0.4;
      const targetZ = isDesktop() ? -Math.sin(scrollRatio * Math.PI) * 1.9 : -0.85;

      reactorGroup.position.x += (targetX - reactorGroup.position.x) * lerpAlpha;
      reactorGroup.position.y += (targetY - reactorGroup.position.y) * lerpAlpha;
      reactorGroup.position.z += (targetZ - reactorGroup.position.z) * lerpAlpha;

      camera.position.x += (mouse.x * 0.32 - camera.position.x) * lerpAlpha;
      camera.position.y += (mouse.y * 0.2 - camera.position.y) * lerpAlpha;
      camera.lookAt(0, 0, -20);

      if (!reducedMotion) {
        logoGroup.rotation.y += (0.015 * ringSpeedMult + spinImpulse) * step;
        logoGroup.rotation.x = Math.sin(elapsed * 0.85) * 0.18 - mouse.y * 0.26;
        logoGroup.rotation.z = Math.cos(elapsed * 0.65) * 0.08 + mouse.x * 0.12;
        logoGroup.position.y = Math.sin(elapsed * 1.5) * 0.11;

        const boost = ringSpeedMult * (1 + scrollVelocity * 2.0);
        ring1.rotation.z += 0.01 * boost * step;
        ring1.rotation.x = Math.PI * 0.36 + mouse.y * 0.32;

        ring2.rotation.x -= 0.008 * boost * step;
        ring2.rotation.y = Math.PI * 0.42 + mouse.x * 0.32;

        ring3.rotation.y += 0.006 * boost * step;
        ring3.rotation.z = mouse.x * 0.26;

        travelOffset += (3.8 + scrollVelocity * 20.0) * dt;
        starUniforms.uTime.value = elapsed;
        starUniforms.uTravel.value = travelOffset;

        horizonGroup.position.x = -mouse.x * 0.45;
        horizonGroup.position.y = -mouse.y * 0.32;
        for (let i = 0; i < horizonRings.length; i++) {
          horizonRings[i].rotation.z += horizonConfigs[i].rotSpeed * dt * (1 + scrollVelocity * 1.4);
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      resizeObserver?.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', triggerShockwave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('esmora-mode', onModeChange);
      window.removeEventListener('esmora-theme', onThemeChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      darkNebulaTex.dispose();
      lightNebulaTex.dispose();
      nebulaGeo.dispose();
      nebulaMat.dispose();
      darkAuraTex.dispose();
      lightAuraTex.dispose();
      auraGeo.dispose();
      auraMat.dispose();
      logoTex.dispose();
      planeGeo.dispose();
      frontMat.dispose();
      backMat.dispose();
      sliceMat.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      satGeo.dispose();
      satMat.dispose();
      shockGeo.dispose();
      shockMat.dispose();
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
      style={{ contain: 'strict', transform: 'translateZ(0)' }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-90 lg:opacity-100"
    />
  );
}
