import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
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

    float angle = uTime * 0.016 + (wrappedZ * 0.003);
    float s = sin(angle);
    float c = cos(angle);
    pos.xy = mat2(c, -s, s, c) * pos.xy;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = -mvPosition.z;
    float ptSize = (aScale * uPixelRatio) * (20.0 / max(depth, 3.0));
    gl_PointSize = clamp(ptSize, 1.0, 7.5);

    float farFade = smoothstep(-92.0, -38.0, wrappedZ);
    float nearFade = 1.0 - smoothstep(1.0, 11.0, wrappedZ);
    float twinkle = 0.78 + 0.22 * sin(uTime * 1.4 + aPhase);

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

const BRAND_PALETTES: Record<
  BrandWorldKey,
  { accent: number; rim: number; emissive: number }
> = {
  esmora: { accent: 0xe04882, rim: 0x9333ea, emissive: 0xd91664 },
  twinsled: { accent: 0xff3b8b, rim: 0x38bdf8, emissive: 0xff2a7a },
  tugonx: { accent: 0xff4500, rim: 0xd9a066, emissive: 0xea3c00 },
  chetrefyl: { accent: 0xc88a52, rim: 0xf4efe6, emissive: 0x9a6234 },
  business: { accent: 0x0ea5e9, rim: 0x10b981, emissive: 0x0284c7 },
};

// Build closed-manifold 3D extruded & beveled sculptural blades matching ESMORA's 3-ribbon "E" silhouette
function buildSculptedEGeometries(): {
  shell: THREE.ExtrudeGeometry[];
  core: THREE.ExtrudeGeometry;
} {
  const extrudeOpts: THREE.ExtrudeGeometryOptions = {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.075,
    bevelSize: 0.048,
    bevelSegments: 5,
    curveSegments: 32,
  };

  // Top sweeping ribbon blade
  const topBlade = new THREE.Shape();
  topBlade.moveTo(-1.12, 0.16);
  topBlade.bezierCurveTo(-1.02, 0.96, -0.32, 1.38, 0.45, 1.38);
  topBlade.bezierCurveTo(0.86, 1.38, 1.18, 1.42, 1.38, 1.54);
  topBlade.bezierCurveTo(1.16, 1.04, 0.78, 0.76, 0.22, 0.74);
  topBlade.bezierCurveTo(-0.36, 0.72, -0.78, 0.54, -0.96, 0.04);
  topBlade.closePath();

  // Center aerodynamic blade
  const midBlade = new THREE.Shape();
  midBlade.moveTo(-1.14, -0.42);
  midBlade.bezierCurveTo(-0.92, 0.22, -0.34, 0.46, 0.34, 0.44);
  midBlade.bezierCurveTo(0.64, 0.43, 0.88, 0.46, 1.04, 0.56);
  midBlade.bezierCurveTo(0.84, 0.06, 0.48, -0.22, -0.14, -0.22);
  midBlade.bezierCurveTo(-0.62, -0.22, -0.92, -0.32, -1.06, -0.58);
  midBlade.closePath();

  // Lower counter-curve anchor blade
  const botBlade = new THREE.Shape();
  botBlade.moveTo(-1.10, -0.56);
  botBlade.bezierCurveTo(-1.14, -1.24, -0.56, -1.48, 0.24, -1.48);
  botBlade.bezierCurveTo(0.72, -1.48, 1.04, -1.46, 1.24, -1.36);
  botBlade.bezierCurveTo(0.96, -0.92, 0.54, -0.78, -0.08, -0.82);
  botBlade.bezierCurveTo(-0.56, -0.85, -0.84, -0.74, -0.92, -0.44);
  botBlade.closePath();

  // Luminous rose-metallic inner spine & under-edge accent strip
  const coreRibbon = new THREE.Shape();
  coreRibbon.moveTo(-1.02, -0.48);
  coreRibbon.bezierCurveTo(-0.82, -0.26, -0.42, -0.16, 0.14, -0.17);
  coreRibbon.bezierCurveTo(0.46, -0.18, 0.72, -0.02, 0.88, 0.28);
  coreRibbon.bezierCurveTo(0.66, -0.14, 0.34, -0.34, -0.18, -0.34);
  coreRibbon.bezierCurveTo(-0.66, -0.34, -0.94, -0.48, -1.04, -0.76);
  coreRibbon.closePath();

  const shell = [topBlade, midBlade, botBlade].map((shape) => {
    const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
    geo.translate(0, 0, -0.13);
    geo.computeVertexNormals();
    return geo;
  });

  const core = new THREE.ExtrudeGeometry(coreRibbon, {
    depth: 0.31,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.022,
    bevelSegments: 3,
    curveSegments: 24,
  });
  core.translate(0, 0, -0.155);
  core.computeVertexNormals();

  return { shell, core };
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
      if (w < 768) return 1.15;
      if (w < 1024) return 1.25;
      if (w >= 1920) return 1.25;
      return 1.4;
    };

    const getSculptureScale = () => {
      const w = window.innerWidth;
      if (w < 768) return Math.max(0.56, Math.min(0.72, w / 540));
      if (w < 1024) return 0.78;
      if (w >= 2200) return 1.02;
      return 0.92;
    };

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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      140
    );
    camera.position.set(0, 0, 9.2);

    // Procedural Studio Softbox Reflections (Real PBR highlights on every beveled metal edge!)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Sculptural Key & Rim Studio Lighting
    const keyLight = new THREE.DirectionalLight(0xfff5f8, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0xe04882, 26, 22);
    accentLight.position.set(3.5, 1.5, 5.5);
    scene.add(accentLight);

    const rimLight = new THREE.PointLight(0x9333ea, 16, 22);
    rimLight.position.set(-4.5, -2.5, 4.5);
    scene.add(rimLight);

    const getDesktopAnchorX = () => {
      const fovRad = (camera.fov * Math.PI) / 180;
      const visibleH = 2 * Math.tan(fovRad / 2) * camera.position.z;
      const visibleW = visibleH * camera.aspect;
      return Math.min(visibleW * 0.22, 2.85);
    };
    let desktopAnchorX = getDesktopAnchorX();

    // 1. TRUE 3D PBR SCULPTED "E" MONOLITH
    const monolithGroup = new THREE.Group();
    monolithGroup.scale.setScalar(getSculptureScale());
    monolithGroup.position.set(isDesktop() ? desktopAnchorX : 0, isDesktop() ? 0.12 : -0.15, 0);
    scene.add(monolithGroup);

    const { shell: shellGeos, core: coreGeo } = buildSculptedEGeometries();

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x282330),
      metalness: 0.94,
      roughness: 0.2,
      clearcoat: 0.72,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.45,
      emissive: new THREE.Color(0x180914),
      emissiveIntensity: 0.35,
    });

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xe04882),
      metalness: 0.65,
      roughness: 0.18,
      clearcoat: 0.85,
      emissive: new THREE.Color(0xd91664),
      emissiveIntensity: 0.85,
      envMapIntensity: 1.2,
    });

    shellGeos.forEach((geo) => {
      monolithGroup.add(new THREE.Mesh(geo, titaniumMat));
    });
    monolithGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // Single Ultra-Fine Architectural Compass Ring (Restrained, zero tutorial clutter)
    const compassGeo = new THREE.TorusGeometry(2.38, 0.008, 8, isMobile() ? 48 : 84);
    const compassMat = new THREE.MeshStandardMaterial({
      color: 0xe04882,
      metalness: 0.88,
      roughness: 0.24,
      emissive: 0xe04882,
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 0.48,
    });
    const compassRing = new THREE.Mesh(compassGeo, compassMat);
    compassRing.rotation.x = Math.PI * 0.38;
    compassRing.rotation.y = -Math.PI * 0.12;
    monolithGroup.add(compassRing);

    // 2. DEEP HORIZON PERSPECTIVE RINGS (Subtle architectural infinity)
    const horizonGroup = new THREE.Group();
    scene.add(horizonGroup);

    const horizonRingGeo = new THREE.TorusGeometry(1, 0.0032, 6, isMobile() ? 40 : 72);
    const horizonConfigs = [
      { radius: 9.5, z: -18, opacity: 0.11 },
      { radius: 16.0, z: -38, opacity: 0.085 },
      { radius: 24.0, z: -62, opacity: 0.06 },
    ];
    const horizonMats: THREE.MeshBasicMaterial[] = [];
    horizonConfigs.forEach((cfg) => {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xe04882,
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

    // 3. 100% GPU GLSL INFINITE-DEPTH COSMIC FIELD
    const particleCount = isMobile() ? 140 : isTablet() ? 260 : 480;
    const pPositions = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    const pPhases = new Float32Array(particleCount);
    const pDarkColors = new Float32Array(particleCount * 3);
    const pLightColors = new Float32Array(particleCount * 3);

    const cDark1 = new THREE.Color(0xf48fb6);
    const cDark2 = new THREE.Color(0xf5f3f0);
    const cDark3 = new THREE.Color(0x9d7bd8);

    const cLight1 = new THREE.Color(0xbe185d);
    const cLight2 = new THREE.Color(0x4b4656);
    const cLight3 = new THREE.Color(0x7c3aed);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.2 + Math.pow(Math.random(), 0.75) * 21.0;
      const angle = Math.random() * Math.PI * 2;
      pPositions[i3] = Math.cos(angle) * radius;
      pPositions[i3 + 1] = Math.sin(angle) * radius;
      pPositions[i3 + 2] = Math.random() * 104.0 - 92.0;

      pScales[i] = 0.65 + Math.pow(Math.random(), 2.0) * 1.9;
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
      uOpacity: { value: 0.72 },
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
    const targetAccent = new THREE.Color(BRAND_PALETTES.esmora.accent);
    const targetRim = new THREE.Color(BRAND_PALETTES.esmora.rim);
    const targetEmissive = new THREE.Color(BRAND_PALETTES.esmora.emissive);

    const applySceneTheme = (mode: string) => {
      const isLight = mode === 'light';
      starUniforms.uLightMix.value = isLight ? 1.0 : 0.0;
      starUniforms.uOpacity.value = isLight ? 0.34 : 0.72;
      starMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      starMat.needsUpdate = true;

      if (isLight) {
        titaniumMat.color.setHex(0x231e2c);
        titaniumMat.envMapIntensity = 1.65;
        titaniumMat.emissiveIntensity = 0.14;
        keyLight.intensity = 2.6;
        compassMat.opacity = 0.42;
      } else {
        titaniumMat.color.setHex(0x2c2636);
        titaniumMat.envMapIntensity = 1.45;
        titaniumMat.emissiveIntensity = 0.35;
        keyLight.intensity = 2.1;
        compassMat.opacity = 0.48;
      }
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
      targetAccent.setHex(pal.accent);
      targetRim.setHex(pal.rim);
      targetEmissive.setHex(pal.emissive);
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

      // Smooth Chameleon Brand-World Shader Morphing
      accentLight.color.lerp(targetAccent, colorLerp);
      rimLight.color.lerp(targetRim, colorLerp);
      coreMat.color.lerp(targetAccent, colorLerp);
      coreMat.emissive.lerp(targetEmissive, colorLerp);
      compassMat.color.lerp(targetAccent, colorLerp);
      compassMat.emissive.lerp(targetAccent, colorLerp);
      for (let i = 0; i < horizonMats.length; i++) {
        horizonMats[i].color.lerp(targetAccent, colorLerp);
      }

      // Disciplined Scroll Positioning: Recedes gently in reading sections so copy stays razor-sharp!
      const scrollRatio = Math.min(1, currentScrollY / cachedMaxScroll);
      const inHero = Math.max(0, 1 - scrollRatio * 4.2);
      const targetX = isDesktop() ? desktopAnchorX + (1 - inHero) * 0.85 : 0;
      const targetY = isDesktop() ? 0.12 - (1 - inHero) * 0.35 : -0.15;
      const targetZ = -(1 - inHero) * 3.8;

      monolithGroup.position.x += (targetX - monolithGroup.position.x) * lerpAlpha;
      monolithGroup.position.y += (targetY - monolithGroup.position.y) * lerpAlpha;
      monolithGroup.position.z += (targetZ - monolithGroup.position.z) * lerpAlpha;

      // Subtle atmospheric canvas fade when deep inside text-heavy sections
      const targetOpacity = 0.38 + inHero * 0.62;
      container.style.opacity = targetOpacity.toFixed(3);

      camera.position.x += (mouse.x * 0.28 - camera.position.x) * lerpAlpha;
      camera.position.y += (mouse.y * 0.18 - camera.position.y) * lerpAlpha;
      camera.lookAt(0, 0, -18);

      if (!reducedMotion) {
        monolithGroup.rotation.y += 0.0085 * step;
        monolithGroup.rotation.x = Math.sin(elapsed * 0.65) * 0.14 - mouse.y * 0.24;
        monolithGroup.rotation.z = Math.cos(elapsed * 0.5) * 0.06 + mouse.x * 0.1;

        compassRing.rotation.z += (0.004 + scrollVelocity * 0.01) * step;

        travelOffset += (2.8 + scrollVelocity * 14.0) * dt;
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
      shellGeos.forEach((g) => g.dispose());
      coreGeo.dispose();
      titaniumMat.dispose();
      coreMat.dispose();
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
