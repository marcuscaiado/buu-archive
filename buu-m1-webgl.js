import * as THREE from './vendor/three.module.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

/**
 * BUU-M1 — Cinematic WebGL2 + Three.js + GSAP ScrollTrigger Hardware Assembly
 * Loads `./assets/buu-m1.glb` (14 independently addressable mechanical groups)
 * and orchestrates a 5-act reversible scroll-driven assembly + genuine 360° hero reveal.
 */
(function initBuuM1WebGL() {
  const section = document.getElementById('chapter-hardware');
  const canvas = document.getElementById('buuM1Canvas');
  const stageEl = document.getElementById('buuM1Stage');
  const captionTitle = document.getElementById('hwCaptionTitle');
  const captionSub = document.getElementById('hwCaptionSub');
  const phaseLabel = section ? section.querySelector('[data-phase-label]') : null;
  const loaderEl = document.getElementById('buuM1Loader');

  if (!section || !canvas || !stageEl) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // 1. RENDERER, SCENE, STUDIO HDRI ENVIRONMENT & 3-POINT COMMERCIAL LIGHTING
  // ---------------------------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Studio softbox HDRI reflection environment via PMREMGenerator + RoomEnvironment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.78;
  pmrem.dispose();

  // Perspective camera with animated position & lookAt target
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 30);
  const camTarget = new THREE.Vector3(0, 0.14, 0);
  camera.position.set(1.95, 1.18, 2.25);
  camera.lookAt(camTarget);

  // Key overhead studio softbox (casts crisp soft contact shadows)
  const keyLight = new THREE.DirectionalLight(0xfff9f4, 2.15);
  keyLight.position.set(2.4, 4.2, 2.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 12;
  const d = 1.65;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.015;
  scene.add(keyLight);

  // Cool architectural rim light tracing the matte-pink dorsal silhouette
  const rimLight = new THREE.DirectionalLight(0xdce8ff, 1.15);
  rimLight.position.set(-2.8, 2.2, -2.4);
  scene.add(rimLight);

  // Subtle warm accent fill catching brushed-gold scroll wheel rims & dock trim
  const goldAccentLight = new THREE.PointLight(0xffe6c2, 1.1, 8, 1.5);
  goldAccentLight.position.set(1.6, 0.55, 1.8);
  scene.add(goldAccentLight);

  // Soft studio contact shadow receiver plane under the magnetic dock
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.ShadowMaterial({ opacity: 0.22 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.355;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // ---------------------------------------------------------------------------
  // 2. PROCEDURAL HIGH-RES PBR TEXTURES (PCB Copper Traces + Soft-Touch Grain)
  // ---------------------------------------------------------------------------
  function createPcbTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#111419';
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine gold copper bus traces
    ctx.strokeStyle = 'rgba(214, 180, 96, 0.55)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 28; i++) {
      const x = 140 + i * 26;
      ctx.beginPath();
      ctx.moveTo(x, 120);
      ctx.lineTo(x, 420 + (i % 4) * 35);
      ctx.lineTo(x + (i % 2 === 0 ? 22 : -22), 520 + (i % 4) * 35);
      ctx.lineTo(x + (i % 2 === 0 ? 22 : -22), 880);
      ctx.stroke();
    }

    // Gold micro-vias
    ctx.fillStyle = '#d8b668';
    for (let i = 0; i < 65; i++) {
      const vx = 180 + ((i * 137) % 660);
      const vy = 150 + ((i * 223) % 720);
      ctx.beginPath();
      ctx.arc(vx, vy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0c0d11';
      ctx.beginPath();
      ctx.arc(vx, vy, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d8b668';
    }

    // Crisp silkscreen markings
    ctx.fillStyle = 'rgba(245, 245, 248, 0.72)';
    ctx.font = '600 28px Inter, sans-serif';
    ctx.fillText('BUU-M1 REV 2.4', 370, 260);
    ctx.font = '500 18px Inter, sans-serif';
    ctx.fillText('PAW3950 // OPTICAL 26K', 385, 295);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  function createMicroGrainBump() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 120 + ((Math.random() * 18) | 0);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 8);
    return tex;
  }

  // ---------------------------------------------------------------------------
  // 3. LOAD BUU-M1 BINARY GLB & WIRE CINEMATIC GSAP SCROLLTRIGGER TIMELINE
  // ---------------------------------------------------------------------------
  const turntableGroup = new THREE.Group();
  const mouseAssemblyGroup = new THREE.Group();
  turntableGroup.add(mouseAssemblyGroup);
  scene.add(turntableGroup);

  const state = {
    loaded: false,
    progress: 0,
    dragYaw: 0,
    smoothDragYaw: 0,
    dragPitch: 0,
    smoothDragPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    meshCount: 0,
    triCount: 0,
    fps: 60,
    tl: null,
  };

  // Interactive pointer drag & keyboard rotation
  stageEl.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    stageEl.setPointerCapture(e.pointerId);
  });
  stageEl.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.dragYaw += dx * 0.008;
    state.dragPitch = Math.max(-0.35, Math.min(0.35, state.dragPitch + dy * 0.005));
  });
  const stopDrag = () => { state.dragging = false; };
  stageEl.addEventListener('pointerup', stopDrag);
  stageEl.addEventListener('pointercancel', stopDrag);
  stageEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); state.dragYaw -= 0.25; }
    else if (e.key === 'ArrowRight') { e.preventDefault(); state.dragYaw += 0.25; }
  });

  // Caption copy per act (minimal, refined Apple pacing)
  const ACTS = [
    { at: 0.0, phase: '01 / ESTABELECIMENTO', title: 'BUU-M1 Wireless.', sub: 'Engenharia interna em 14 módulos independentes.' },
    { at: 0.16, phase: '02 / ARQUITETURA INTERNA', title: 'Sensor PAW3950 & PCB.', sub: 'Óptica 26K, bateria Li-Po e trilhas em ouro.' },
    { at: 0.36, phase: '03 / INTEGRAÇÃO MECÂNICA', title: 'Switches Ópticos & Scroll Ouro.', sub: 'Atuação de 0.2ms, encoder ALPS e chassi estrutural.' },
    { at: 0.65, phase: '04 / FECHAMENTO EXTERIOR', title: 'Silhueta Matte Pink.', sub: 'Polímero soft-touch acoplado sobre o dock magnético.' },
    { at: 0.81, phase: '05 / HERO REVEAL 360°', title: 'BUU-M1 em Estúdio.', sub: 'Arraste ou role para inspecionar cada ângulo.' },
  ];

  let lastActIdx = -1;
  function updateCaption(p) {
    let idx = 0;
    for (let i = ACTS.length - 1; i >= 0; i--) {
      if (p >= ACTS[i].at) { idx = i; break; }
    }
    if (idx !== lastActIdx) {
      lastActIdx = idx;
      if (phaseLabel) phaseLabel.textContent = ACTS[idx].phase;
      if (captionTitle) captionTitle.textContent = ACTS[idx].title;
      if (captionSub) captionSub.textContent = ACTS[idx].sub;
    }
  }

  const gltfLoader = new GLTFLoader();
  gltfLoader.load(
    './assets/buu-m1.glb',
    (gltf) => {
      const root = gltf.scene;
      const pcbTex = createPcbTexture();
      const grainBump = createMicroGrainBump();

      const parts = {};
      root.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          state.meshCount++;
          const g = obj.geometry;
          state.triCount += g.index ? g.index.count / 3 : g.attributes.position.count / 3;

          if (obj.material) {
            if (obj.material.name === 'MatteBlackPCB') {
              obj.material.map = pcbTex;
              obj.material.bumpMap = pcbTex;
              obj.material.bumpScale = 0.003;
              obj.material.needsUpdate = true;
            } else if (obj.material.name === 'MattePinkShell' || obj.material.name === 'MatteObsidianPolymer') {
              obj.material.bumpMap = grainBump;
              obj.material.bumpScale = 0.0012;
              obj.material.needsUpdate = true;
            }
          }
        }
      });

      // Extract named mechanical component groups
      const rootNode = root.getObjectByName('BUU_M1_ROOT') || root;
      const childNames = [
        'magnetic_dock',
        'bottom_housing',
        'sensor_assembly',
        'main_pcb',
        'battery',
        'switches_lr',
        'scroll_assembly',
        'internal_frame',
        'side_buttons_assembly',
        'center_bridge',
        'button_left',
        'button_right',
        'rear_pink_shell',
        'fasteners',
      ];

      for (const name of childNames) {
        const node = rootNode.getObjectByName(name);
        if (node) parts[name] = node;
      }

      // Mount dock directly on turntable; mount all mouse components inside mouseAssemblyGroup
      // so the assembled mouse can cleanly tilt & seat onto the angled magnetic dock (matching docks-buu.jpg!)
      if (parts.magnetic_dock) {
        turntableGroup.add(parts.magnetic_dock);
      }
      for (const name of childNames) {
        if (name !== 'magnetic_dock' && parts[name]) {
          mouseAssemblyGroup.add(parts[name]);
        }
      }

      // -----------------------------------------------------------------------
      // EXPLODED INITIAL POSITIONS (Tightly framed inside studio viewport!)
      // -----------------------------------------------------------------------
      const explodedPose = {
        magnetic_dock:         { x:  0.00, y: -0.32, z:  0.00, rx: 0,    ry: 0,    rz: 0 },
        bottom_housing:        { x:  0.00, y: -0.18, z:  0.00, rx: 0,    ry: 0,    rz: 0 },
        sensor_assembly:       { x:  0.00, y: -0.10, z: -0.18, rx: 0,    ry: 0,    rz: 0 },
        main_pcb:              { x:  0.00, y:  0.02, z:  0.00, rx: 0,    ry: 0,    rz: 0 },
        battery:               { x:  0.00, y:  0.16, z: -0.26, rx: 0.08, ry: 0,    rz: 0 },
        switches_lr:           { x:  0.00, y:  0.20, z:  0.18, rx: 0,    ry: 0,    rz: 0 },
        scroll_assembly:       { x:  0.34, y:  0.26, z:  0.20, rx: 0,    ry: 0,    rz: -0.16 },
        side_buttons_assembly: { x: -0.36, y:  0.12, z:  0.05, rx: 0,    ry: 0,    rz: 0.12 },
        internal_frame:        { x:  0.00, y:  0.32, z: -0.04, rx: 0,    ry: 0,    rz: 0 },
        fasteners:             { x:  0.00, y:  0.42, z:  0.00, rx: 0,    ry: 0,    rz: 0 },
        center_bridge:         { x:  0.00, y:  0.46, z:  0.14, rx: 0,    ry: 0,    rz: 0 },
        rear_pink_shell:       { x:  0.00, y:  0.54, z: -0.28, rx: -0.14,ry: 0,    rz: 0 },
        button_left:           { x: -0.18, y:  0.50, z:  0.22, rx: 0.10, ry: 0,    rz: 0.12 },
        button_right:          { x:  0.18, y:  0.50, z:  0.22, rx: 0.10, ry: 0,    rz: -0.12 },
      };

      // Helper to apply exploded state
      function setExplodedState() {
        for (const [name, p] of Object.entries(explodedPose)) {
          const obj = parts[name];
          if (!obj) continue;
          obj.position.set(p.x, p.y, p.z);
          obj.rotation.set(p.rx, p.ry, p.rz);
        }
        mouseAssemblyGroup.position.set(0, 0.06, 0);
        mouseAssemblyGroup.rotation.set(0, 0, 0);
        turntableGroup.rotation.set(0, 2.38, 0);
      }

      // Final docked pose matching docks-buu.jpg:
      // Nose tilted UP (+X rotation around rear), cradled snugly against the obsidian + gold dock,
      // turntable angled so the matte-pink dorsal shell, gold scroll wheel & left thumb flank face the camera!
      const DOCKED_ROT_X = -0.80;
      const DOCKED_POS_Y = 0.09;
      const DOCKED_POS_Z = 0.02;
      const HERO_YAW = 2.42;

      if (prefersReducedMotion) {
        // Jump straight to fully assembled hero pose on dock
        mouseAssemblyGroup.position.set(0, DOCKED_POS_Y, DOCKED_POS_Z);
        mouseAssemblyGroup.rotation.set(DOCKED_ROT_X, 0, 0);
        turntableGroup.rotation.set(0, HERO_YAW, 0);
        camera.position.set(1.38, 0.56, 1.72);
        camTarget.set(0, 0.14, 0);
        camera.lookAt(camTarget);
        updateCaption(1.0);
      } else {
        setExplodedState();
        updateCaption(0.0);

        // ---------------------------------------------------------------------
        // GSAP + SCROLLTRIGGER 5-ACT CINEMATIC TIMELINE (0.0 -> 1.0, REVERSIBLE)
        // ---------------------------------------------------------------------
        const gsapLib = window.gsap;
        const ST = window.ScrollTrigger;
        if (gsapLib && ST) {
          gsapLib.registerPlugin(ST);
        }

        const camProxy = {
          px: 2.28, py: 1.32, pz: 2.58,
          tx: 0.00, ty: 0.14, tz: 0.00,
        };

        const tl = gsapLib.timeline({
          paused: false,
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            onUpdate: (self) => {
              state.progress = self.progress;
              updateCaption(self.progress);
            },
          },
          onUpdate: () => {
            camera.position.set(camProxy.px, camProxy.py, camProxy.pz);
            camTarget.set(camProxy.tx, camProxy.ty, camProxy.tz);
          },
        });

        // ACT 1 (0.00 -> 0.15): Establishing Shot — Camera glides smoothly closer to exploded hardware
        tl.to(camProxy, { px: 1.56, py: 0.90, pz: 1.84, ty: 0.14, duration: 0.15 }, 0.00);
        tl.to(turntableGroup.rotation, { y: 2.15, duration: 0.15 }, 0.00);

        // ACT 2 (0.15 -> 0.35): Internal Assembly — Bottom chassis, Optical sensor, Main PCB, Battery
        tl.to(parts.bottom_housing.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.15);
        tl.to(parts.sensor_assembly.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.18);
        tl.to(parts.main_pcb.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.22);
        tl.to(parts.battery.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.25);
        tl.to(parts.battery.rotation, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.25);
        tl.to(camProxy, { px: 1.38, py: 0.74, pz: 1.62, ty: 0.12, duration: 0.20 }, 0.15);

        // ACT 3 (0.35 -> 0.65): Mechanical Integration — Switches, Scroll+Encoder, Side buttons, Frame, Fasteners
        tl.to(parts.switches_lr.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.35);
        tl.to(parts.scroll_assembly.position, { x: 0, y: 0, z: 0, duration: 0.15, ease: 'power3.out' }, 0.39);
        tl.to(parts.scroll_assembly.rotation, { x: 0, y: 0, z: 0, duration: 0.15, ease: 'power3.out' }, 0.39);
        tl.to(parts.side_buttons_assembly.position, { x: 0, y: 0, z: 0, duration: 0.14, ease: 'power3.out' }, 0.44);
        tl.to(parts.side_buttons_assembly.rotation, { x: 0, y: 0, z: 0, duration: 0.14, ease: 'power3.out' }, 0.44);
        tl.to(parts.internal_frame.position, { x: 0, y: 0, z: 0, duration: 0.14, ease: 'power3.out' }, 0.49);
        tl.to(parts.fasteners.position, { x: 0, y: 0, z: 0, duration: 0.10, ease: 'power2.in' }, 0.55);
        tl.to(turntableGroup.rotation, { y: HERO_YAW, duration: 0.30 }, 0.35);
        tl.to(camProxy, { px: 1.28, py: 0.66, pz: 1.54, ty: 0.12, duration: 0.30 }, 0.35);

        // ACT 4 (0.65 -> 0.80): Exterior Assembly — Matte Pink Shell closes + Seats onto Magnetic Dock
        tl.to(parts.center_bridge.position, { x: 0, y: 0, z: 0, duration: 0.10, ease: 'power3.out' }, 0.65);
        tl.to(parts.rear_pink_shell.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.66);
        tl.to(parts.rear_pink_shell.rotation, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.66);
        tl.to(parts.button_left.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.68);
        tl.to(parts.button_left.rotation, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.68);
        tl.to(parts.button_right.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.68);
        tl.to(parts.button_right.rotation, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.68);

        // Dock glides cleanly up and mouse tilts smoothly into its docked hero stance (matching docks-buu.jpg!)
        tl.to(parts.magnetic_dock.position, { x: 0, y: 0, z: 0, duration: 0.12, ease: 'power3.out' }, 0.69);
        tl.to(mouseAssemblyGroup.position, { x: 0, y: DOCKED_POS_Y, z: DOCKED_POS_Z, duration: 0.12, ease: 'power3.inOut' }, 0.70);
        tl.to(mouseAssemblyGroup.rotation, { x: DOCKED_ROT_X, y: 0, z: 0, duration: 0.12, ease: 'power3.inOut' }, 0.70);

        // ACT 5 (0.80 -> 1.00): Hero Reveal — Camera pulls back + Genuine 360° 3D Turntable Spin ending on exact docks-buu.jpg hero angle!
        tl.to(camProxy, { px: 1.46, py: 0.56, pz: 1.82, ty: 0.14, duration: 0.20, ease: 'power2.out' }, 0.80);
        tl.to(turntableGroup.rotation, { y: HERO_YAW + Math.PI * 2, duration: 0.20, ease: 'none' }, 0.80);

        state.tl = tl;
      }

      state.loaded = true;
      if (loaderEl) loaderEl.hidden = true;
    },
    undefined,
    (err) => {
      console.error('BUU-M1 GLB Load Error:', err);
      if (loaderEl) loaderEl.textContent = 'Erro ao carregar modelo 3D BUU-M1.';
    }
  );

  // ---------------------------------------------------------------------------
  // 4. RESIZE, RENDER LOOP & QA TELEMETRY HOOK
  // ---------------------------------------------------------------------------
  function resize() {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  let frameCount = 0;
  let fpsStart = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);

    // Smooth interactive drag damping
    state.smoothDragYaw += (state.dragYaw - state.smoothDragYaw) * 0.12;
    state.smoothDragPitch += (state.dragPitch - state.smoothDragPitch) * 0.12;

    // Apply user drag offset cleanly on top of scene
    scene.rotation.y = state.smoothDragYaw;
    scene.rotation.x = state.smoothDragPitch;

    camera.lookAt(camTarget);
    renderer.render(scene, camera);

    frameCount++;
    if (now - fpsStart >= 500) {
      state.fps = Math.round((frameCount * 1000) / (now - fpsStart));
      frameCount = 0;
      fpsStart = now;
    }
  }
  requestAnimationFrame(animate);

  // Expose verifiable QA & visual inspection API
  window.__BUU_M1_QA__ = {
    isLoaded: () => state.loaded,
    getStats: () => ({
      loaded: state.loaded,
      meshCount: state.meshCount,
      triCount: Math.round(state.triCount),
      progress: Number(state.progress.toFixed(3)),
      fps: state.fps,
    }),
    setProgress: (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      if (state.tl) {
        state.tl.progress(clamped);
        state.progress = clamped;
        updateCaption(clamped);
        renderer.render(scene, camera);
      }
    },
    setYaw: (rad) => {
      state.dragYaw = rad;
      state.smoothDragYaw = rad;
      scene.rotation.y = rad;
      renderer.render(scene, camera);
    },
  };
})();
