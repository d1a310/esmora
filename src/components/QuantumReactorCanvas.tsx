import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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
      // Graceful CSS fallback when WebGL is disabled or unsupported
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, getDprCap()));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.4);

    // Lightweight Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.05);
    scene.add(ambient);

    const pinkLight = new THREE.PointLight(0xff2a7a, 28, 25);
    pinkLight.position.set(4, 3, 6);
    scene.add(pinkLight);

    const violetLight = new THREE.PointLight(0x9333ea, 20, 25);
    violetLight.position.set(-5, -2, 5);
    scene.add(violetLight);

    // Master 3D E-Logo Reactor Group
    const reactorGroup = new THREE.Group();
    const initialScale = isMobile() ? 0.72 : isTablet() ? 0.86 : 1.0;
    reactorGroup.scale.setScalar(initialScale);
    reactorGroup.position.set(isDesktop() ? 2.45 : 0, isDesktop() ? 0.2 : -0.25, 0);
    scene.add(reactorGroup);

    // 1. CONTINUOUSLY SPINNING 360° VOLUMETRIC 3D "E" SCULPTURE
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

    const ringSegs = isMobile() ? 48 : 80;

    const ring1Geo = new THREE.TorusGeometry(2.22, 0.018, 10, ringSegs);
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    reactorGroup.add(ring1);

    const satGeo = new THREE.SphereGeometry(0.068, 10, 10);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const sat1 = new THREE.Mesh(satGeo, satMat);
    sat1.position.set(2.22, 0, 0);
    ring1.add(sat1);

    const ring2Geo = new THREE.TorusGeometry(2.62, 0.014, 10, ringSegs);
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2);
    ring2.rotation.y = Math.PI * 0.42;
    reactorGroup.add(ring2);

    const sat2 = new THREE.Mesh(satGeo, satMat);
    sat2.position.set(0, 2.62, 0);
    ring2.add(sat2);

    const ring3Geo = new THREE.TorusGeometry(3.0, 0.01, 8, ringSegs);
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

    // 3. Adaptive Lightweight 3D Space Vortex Field
    const particleCount = isMobile() ? 110 : isTablet() ? 220 : 440;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const cPink = new THREE.Color(0xff2a7a);
    const cWhite = new THREE.Color(0xffe4f2);
    const cViolet = new THREE.Color(0xa855f7);
    const cDayPink = new THREE.Color(0xd91664);
    const cDayViolet = new THREE.Color(0x7c3aed);
    const cDaySlate = new THREE.Color(0x64748b);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.2 + Math.random() * 13;
      const angle = Math.random() * Math.PI * 2;
      pPositions[i3] = Math.cos(angle) * radius;
      pPositions[i3 + 1] = Math.sin(angle) * radius;
      pPositions[i3 + 2] = (Math.random() - 0.8) * 48;

      const pick = i % 5 === 0 ? cWhite : i % 3 === 0 ? cViolet : cPink;
      pColors[i3] = pick.r;
      pColors[i3 + 1] = pick.g;
      pColors[i3 + 2] = pick.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: isMobile() ? 0.075 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const vortexPoints = new THREE.Points(pGeo, pMat);
    scene.add(vortexPoints);

    // Live Day/Night WebGL Atmosphere Synchronization
    const applySceneTheme = (mode: string) => {
      const isLight = mode === 'light';
      if (isLight) {
        ambient.intensity = 1.65;
        pinkLight.intensity = 18;
        violetLight.intensity = 14;
        ringMat1.color.setHex(0xd91664);
        ringMat1.emissive.setHex(0xff2a7a);
        ringMat1.emissiveIntensity = 0.2;
        ringMat1.metalness = 0.72;
        ringMat1.roughness = 0.25;
        ringMat2.color.setHex(0x7c3aed);
        ringMat2.emissive.setHex(0x6d28d9);
        ringMat2.emissiveIntensity = 0.16;
        ringMat2.metalness = 0.72;
        ringMat2.roughness = 0.26;
        satMat.color.setHex(0x1b0d2e);
        shockMat.color.setHex(0xd91664);
        shockMat.blending = THREE.NormalBlending;
        shockMat.needsUpdate = true;
        pMat.blending = THREE.NormalBlending;
        pMat.opacity = 0.42;
        pMat.needsUpdate = true;
      } else {
        ambient.intensity = 1.05;
        pinkLight.intensity = 28;
        violetLight.intensity = 20;
        ringMat1.color.setHex(0xffd1e6);
        ringMat1.emissive.setHex(0xff2a7a);
        ringMat1.emissiveIntensity = 0.38;
        ringMat1.metalness = 0.86;
        ringMat1.roughness = 0.2;
        ringMat2.color.setHex(0xc084fc);
        ringMat2.emissive.setHex(0x7e22ce);
        ringMat2.emissiveIntensity = 0.3;
        ringMat2.metalness = 0.84;
        ringMat2.roughness = 0.24;
        satMat.color.setHex(0xffffff);
        shockMat.color.setHex(0xff5ca8);
        shockMat.blending = THREE.AdditiveBlending;
        shockMat.needsUpdate = true;
        pMat.blending = THREE.AdditiveBlending;
        pMat.opacity = 0.62;
        pMat.needsUpdate = true;
      }

      const colAttr = pGeo.attributes.color.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const pick = isLight
          ? i % 5 === 0
            ? cDaySlate
            : i % 3 === 0
              ? cDayViolet
              : cDayPink
          : i % 5 === 0
            ? cWhite
            : i % 3 === 0
              ? cViolet
              : cPink;
        colAttr[i3] = pick.r;
        colAttr[i3 + 1] = pick.g;
        colAttr[i3 + 2] = pick.b;
      }
      pGeo.attributes.color.needsUpdate = true;
    };

    applySceneTheme(document.documentElement.dataset.theme || 'dark');

    const onThemeChange = (e: Event) => {
      const next = (e as CustomEvent<string>).detail;
      if (next === 'light' || next === 'dark') {
        applySceneTheme(next);
      }
    };

    // Interaction State
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let spinImpulse = 0;
    let shockProgress = 1.5;
    let ringSpeedMult = 1.0;
    let isHidden = document.hidden;
    let contextLost = false;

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
      scrollVelocity = Math.min(1.5, scrollVelocity + delta * 0.005);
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

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, getDprCap()));
      renderer.setSize(window.innerWidth, window.innerHeight);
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

      // Frame-rate independent delta (normalized to 60fps so 60Hz, 120Hz & 144Hz move identically!)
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
        shockMat.opacity = Math.max(0, (1 - shockProgress) * 0.8);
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

        const pArr = pGeo.attributes.position.array as Float32Array;
        const zStep = (0.032 + scrollVelocity * 0.34) * step;
        for (let i = 2; i < pArr.length; i += 3) {
          pArr[i] += zStep;
          if (pArr[i] > 10) pArr[i] = -38;
        }
        pGeo.attributes.position.needsUpdate = true;
        vortexPoints.rotation.z = elapsed * 0.028;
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
      pGeo.dispose();
      pMat.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-85 lg:opacity-100"
    />
  );
}
