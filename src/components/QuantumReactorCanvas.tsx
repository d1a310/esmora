import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uTravel;
  uniform float uPixelRatio;
  uniform float uSizeScale;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aDarkColor;
  attribute vec3 aLightColor;
  uniform float uLightMix;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Pure GPU infinite z-wrap tunnel (-88.0 -> +12.0 = 100 units of deep infinity!)
    float zSpan = 100.0;
    float wrappedZ = mod(pos.z + uTravel + 88.0, zSpan) - 88.0;
    pos.z = wrappedZ;

    // Gentle orbital drift in infinite depth
    float angle = uTime * 0.025 + (wrappedZ * 0.004);
    float s = sin(angle);
    float c = cos(angle);
    vec2 rotated = mat2(c, -s, s, c) * pos.xy;
    pos.xy = rotated;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = -mvPosition.z;
    // Perspective point sizing clamped so near stars never cause fill-rate lag
    float ptSize = (aScale * uSizeScale * uPixelRatio) * (24.0 / max(depth, 2.5));
    gl_PointSize = clamp(ptSize, 1.2, 11.0);

    // Smooth atmospheric fade from deep infinity (-88) and clean exit near camera (+8)
    float farFade = smoothstep(-88.0, -42.0, wrappedZ);
    float nearFade = 1.0 - smoothstep(2.0, 11.5, wrappedZ);
    float twinkle = 0.72 + 0.28 * sin(uTime * 1.9 + aPhase);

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

    // Crisp luminous core with silky circular falloff
    float core = smoothstep(0.5, 0.05, d);
    float spark = pow(core, 1.65);
    gl_FragColor = vec4(vColor, spark * vAlpha * uOpacity);
  }
`;

// Generates a soft procedural radial nebula glow texture on an offscreen 128x128 canvas (zero HTTP request!)
function createAuraTexture(innerRgba: string, midRgba: string, outerRgba: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, innerRgba);
    grad.addColorStop(0.45, midRgba);
    grad.addColorStop(1, outerRgba);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function QuantumReactorCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.innerWidth < 768;
    const isTablet = () => window.innerWidth >= 768 && window.innerWidth < 1024;
    const isDesktop = () => window.innerWidth >= 1024;
    const getDprCap = () => (isMobile() ? 1.15 : isTablet() ? 1.35 : 1.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile(),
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
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      140
    );
    camera.position.set(0, 0, 9.4);

    // Studio Lighting (Preserves full metallic richness of the 3D E & rings in both Night & Day)
    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);

    const pinkLight = new THREE.PointLight(0xff2a7a, 30, 28);
    pinkLight.position.set(4, 3, 6);
    scene.add(pinkLight);

    const violetLight = new THREE.PointLight(0x9333ea, 22, 28);
    violetLight.position.set(-5, -2, 5);
    scene.add(violetLight);

    // =========================================================================
    // 1. MASTER 3D E-LOGO REACTOR (Identical Flagship Quality in Night & Day!)
    // =========================================================================
    const reactorGroup = new THREE.Group();
    const initialScale = isMobile() ? 0.72 : isTablet() ? 0.86 : 1.0;
    reactorGroup.scale.setScalar(initialScale);
    reactorGroup.position.set(isDesktop() ? 2.45 : 0, isDesktop() ? 0.2 : -0.25, 0);
    scene.add(reactorGroup);

    // Soft Studio Aura Disc Behind the 3D E (Gives luxury halo separation in BOTH Night & Day!)
    const darkAuraTex = createAuraTexture(
      'rgba(255, 42, 122, 0.28)',
      'rgba(147, 51, 234, 0.12)',
      'rgba(4, 2, 8, 0)'
    );
    const lightAuraTex = createAuraTexture(
      'rgba(255, 42, 122, 0.22)',
      'rgba(139, 92, 246, 0.14)',
      'rgba(239, 234, 246, 0)'
    );
    const auraGeo = new THREE.PlaneGeometry(7.2, 7.2);
    const auraMat = new THREE.MeshBasicMaterial({
      map: darkAuraTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    auraMesh.position.z = -1.2;
    reactorGroup.add(auraMesh);

    const logoGroup = new THREE.Group();
    reactorGroup.add(logoGroup);

    const texLoader = new THREE.TextureLoader();
    const logoTex = texLoader.load('/esmora-e-3d.webp');
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    const planeGeo = new THREE.PlaneGeometry(3.2, 3.2);

    const frontMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.FrontSide,
    });
    const frontMesh = new THREE.Mesh(planeGeo, frontMat);
    frontMesh.position.z = 0.17;
    logoGroup.add(frontMesh);

    const backMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.BackSide,
      color: new THREE.Color(0xf7c2da),
    });
    const backMesh = new THREE.Mesh(planeGeo, backMat);
    backMesh.position.z = -0.17;
    logoGroup.add(backMesh);

    const sliceMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true,
      alphaTest: 0.32,
      color: new THREE.Color(0xc42068),
      side: THREE.DoubleSide,
    });

    const sliceCount = isMobile() ? 6 : 11;
    for (let i = 0; i < sliceCount; i++) {
      const z = -0.15 + (i / (sliceCount - 1)) * 0.3;
      const slice = new THREE.Mesh(planeGeo, sliceMat);
      slice.position.z = z;
      logoGroup.add(slice);
    }

    // 2. Three Interlocking 3D Gyroscopic Metallic Rings + Orbiting Satellites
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

    const ringSegs = isMobile() ? 48 : 76;

    const ring1Geo = new THREE.TorusGeometry(2.22, 0.019, 10, ringSegs);
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    reactorGroup.add(ring1);

    const satGeo = new THREE.SphereGeometry(0.07, 10, 10);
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

    const shockGeo = new THREE.RingGeometry(1.55, 1.68, 48);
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
    // 3. DEEP INFINITY PERSPECTIVE HORIZON RINGS (Receding into -Z Cosmos!)
    // =========================================================================
    const horizonGroup = new THREE.Group();
    scene.add(horizonGroup);

    const horizonRingGeo = new THREE.TorusGeometry(1, 0.0045, 6, isMobile() ? 48 : 84);
    const horizonMats: THREE.MeshBasicMaterial[] = [];
    const horizonRings: THREE.Mesh[] = [];
    const horizonConfigs = [
      { radius: 8.5, z: -12, opacity: 0.16, rotSpeed: 0.04 },
      { radius: 13.5, z: -26, opacity: 0.13, rotSpeed: -0.03 },
      { radius: 19.5, z: -44, opacity: 0.1, rotSpeed: 0.025 },
      { radius: 26.0, z: -64, opacity: 0.075, rotSpeed: -0.02 },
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
    // 4. 100% GPU GLSL INFINITE DEEP-SPACE STARFIELD (Zero CPU Loop per Frame!)
    // =========================================================================
    const particleCount = isMobile() ? 220 : isTablet() ? 420 : 760;
    const pPositions = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    const pPhases = new Float32Array(particleCount);
    const pDarkColors = new Float32Array(particleCount * 3);
    const pLightColors = new Float32Array(particleCount * 3);

    const cDarkPink = new THREE.Color(0xff3d8e);
    const cDarkWhite = new THREE.Color(0xfff0f8);
    const cDarkViolet = new THREE.Color(0xb875ff);
    const cDarkCyan = new THREE.Color(0xd8b4fe);

    const cDayPink = new THREE.Color(0xd91664);
    const cDayViolet = new THREE.Color(0x6d28d9);
    const cDayPlum = new THREE.Color(0x4c1d95);
    const cDayRose = new THREE.Color(0xbe185d);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Wide cosmic tunnel distribution so center & peripheral depth both feel infinite
      const radius = 2.6 + Math.pow(Math.random(), 0.72) * 22.0;
      const angle = Math.random() * Math.PI * 2;
      pPositions[i3] = Math.cos(angle) * radius;
      pPositions[i3 + 1] = Math.sin(angle) * radius;
      pPositions[i3 + 2] = Math.random() * 100.0 - 88.0;

      pScales[i] = 0.75 + Math.pow(Math.random(), 1.8) * 2.4;
      pPhases[i] = Math.random() * Math.PI * 2;

      const dPick =
        i % 7 === 0 ? cDarkWhite : i % 4 === 0 ? cDarkCyan : i % 3 === 0 ? cDarkViolet : cDarkPink;
      pDarkColors[i3] = dPick.r;
      pDarkColors[i3 + 1] = dPick.g;
      pDarkColors[i3 + 2] = dPick.b;

      const lPick =
        i % 5 === 0 ? cDayPlum : i % 3 === 0 ? cDayViolet : i % 2 === 0 ? cDayPink : cDayRose;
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
      uPixelRatio: { value: dpr },
      uSizeScale: { value: isMobile() ? 1.15 : 1.0 },
      uLightMix: { value: 0 },
      uOpacity: { value: 0.88 },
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

    // Live Day/Night WebGL Synchronization (Zero lag, instant uniform swap!)
    const applySceneTheme = (mode: string) => {
      const isLight = mode === 'light';
      starUniforms.uLightMix.value = isLight ? 1.0 : 0.0;
      starUniforms.uOpacity.value = isLight ? 0.62 : 0.92;
      starMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      starMat.needsUpdate = true;

      auraMat.map = isLight ? lightAuraTex : darkAuraTex;
      auraMat.opacity = isLight ? 0.95 : 0.9;
      auraMat.needsUpdate = true;

      if (isLight) {
        // Keep the 3D brushed-titanium E razor sharp & rich, with sculpted magenta-violet rings!
        ambient.intensity = 1.35;
        pinkLight.intensity = 22;
        violetLight.intensity = 18;
        ringMat1.color.setHex(0xc8145e);
        ringMat1.emissive.setHex(0xff2a7a);
        ringMat1.emissiveIntensity = 0.24;
        ringMat1.metalness = 0.76;
        ringMat1.roughness = 0.22;
        ringMat2.color.setHex(0x6d28d9);
        ringMat2.emissive.setHex(0x7c3aed);
        ringMat2.emissiveIntensity = 0.2;
        ringMat2.metalness = 0.76;
        ringMat2.roughness = 0.22;
        satMat.color.setHex(0x160c26);
        shockMat.color.setHex(0xc8145e);
        shockMat.blending = THREE.NormalBlending;
        shockMat.needsUpdate = true;
        horizonMats.forEach((m, idx) => {
          m.color.setHex(idx % 2 === 0 ? 0xc8145e : 0x6d28d9);
          m.opacity = horizonConfigs[idx].opacity * 1.05;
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
          m.opacity = horizonConfigs[idx].opacity * 1.15;
        });
      }
    };

    applySceneTheme(document.documentElement.dataset.theme || 'dark');

    // Interaction State
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let spinImpulse = 0;
    let shockProgress = 1.5;
    let ringSpeedMult = 1.0;
    let isHidden = document.hidden;
    let contextLost = false;
    let travelOffset = 0;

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
      const delta = Math.abs(y - lastScrollY);
      scrollVelocity = Math.min(1.8, scrollVelocity + delta * 0.006);
      spinImpulse = Math.min(0.14, spinImpulse + delta * 0.0005);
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

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      const nextDpr = Math.min(window.devicePixelRatio || 1, getDprCap());
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      starUniforms.uPixelRatio.value = nextDpr;
      const s = isMobile() ? 0.72 : isTablet() ? 0.86 : 1.0;
      reactorGroup.scale.setScalar(s);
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
      if (isHidden || contextLost) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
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
        shockMat.opacity = Math.max(0, (1 - shockProgress) * 0.75);
      } else {
        shockMat.opacity = 0;
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollRatio = window.scrollY / maxScroll;

      const targetX = isDesktop()
        ? Math.cos(scrollRatio * Math.PI * 2.1) * 2.5
        : Math.sin(scrollRatio * Math.PI * 2) * 0.45;
      const targetY = isDesktop()
        ? Math.sin(scrollRatio * Math.PI * 2.6) * 0.45 + 0.15
        : -0.25 + Math.sin(scrollRatio * Math.PI * 1.5) * 0.45;
      const targetZ = isDesktop() ? -Math.sin(scrollRatio * Math.PI) * 2.0 : -0.9;

      reactorGroup.position.x += (targetX - reactorGroup.position.x) * lerpAlpha;
      reactorGroup.position.y += (targetY - reactorGroup.position.y) * lerpAlpha;
      reactorGroup.position.z += (targetZ - reactorGroup.position.z) * lerpAlpha;

      // Subtle camera parallax deepens the infinite-space parallax illusion!
      camera.position.x += (mouse.x * 0.35 - camera.position.x) * lerpAlpha;
      camera.position.y += (mouse.y * 0.22 - camera.position.y) * lerpAlpha;
      camera.lookAt(0, 0, -18);

      if (!reducedMotion) {
        logoGroup.rotation.y += (0.015 * ringSpeedMult + spinImpulse) * step;
        logoGroup.rotation.x = Math.sin(elapsed * 0.85) * 0.18 - mouse.y * 0.28;
        logoGroup.rotation.z = Math.cos(elapsed * 0.65) * 0.08 + mouse.x * 0.12;
        logoGroup.position.y = Math.sin(elapsed * 1.5) * 0.12;

        const boost = ringSpeedMult * (1 + scrollVelocity * 2.2);
        ring1.rotation.z += 0.01 * boost * step;
        ring1.rotation.x = Math.PI * 0.36 + mouse.y * 0.35;

        ring2.rotation.x -= 0.008 * boost * step;
        ring2.rotation.y = Math.PI * 0.42 + mouse.x * 0.35;

        ring3.rotation.y += 0.006 * boost * step;
        ring3.rotation.z = mouse.x * 0.28;

        // GPU Shader Infinity Travel (Zero CPU array loop!)
        travelOffset += (3.6 + scrollVelocity * 22.0) * dt;
        starUniforms.uTime.value = elapsed;
        starUniforms.uTravel.value = travelOffset;

        // Slow parallax rotation on deep-space horizon rings
        horizonGroup.position.x = -mouse.x * 0.5;
        horizonGroup.position.y = -mouse.y * 0.35;
        for (let i = 0; i < horizonRings.length; i++) {
          horizonRings[i].rotation.z += horizonConfigs[i].rotSpeed * dt * (1 + scrollVelocity * 1.5);
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', triggerShockwave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('esmora-mode', onModeChange);
      window.removeEventListener('esmora-theme', onThemeChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-90 lg:opacity-100"
    />
  );
}
