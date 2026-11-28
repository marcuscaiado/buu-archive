/**
 * BUU-M1 — Blender Cycles Photorealistic Scroll-Scrubbed Sequence Player
 * Loads 120 Cycles OptiX frames (`./assets/buu-m1-seq/frame_0001.webp` .. `frame_0120.webp`)
 * and scrubs smoothly via GSAP + ScrollTrigger in 5 reversible acts.
 */
(function initBuuM1Sequence() {
  const TOTAL_FRAMES = 120;
  const section = document.getElementById('chapter-hardware');
  const canvas = document.getElementById('buuM1Canvas');
  const stageEl = document.getElementById('buuM1Stage');
  const captionTitle = document.getElementById('hwCaptionTitle');
  const captionSub = document.getElementById('hwCaptionSub');
  const phaseLabel = section ? section.querySelector('[data-phase-label]') : null;
  const loaderEl = document.getElementById('buuM1Loader');

  if (!section || !canvas || !stageEl) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const frames = new Array(TOTAL_FRAMES);
  const state = {
    loadedCount: 0,
    ready: false,
    progress: prefersReducedMotion ? 1.0 : 0.0,
    currentFrame: prefersReducedMotion ? TOTAL_FRAMES - 1 : 0,
    targetFrame: prefersReducedMotion ? TOTAL_FRAMES - 1 : 0,
    tl: null,
  };

  const ACTS = [
    { at: 0.00, phase: '01 / ESTABELECIMENTO', title: 'BUU-M1 Wireless.', sub: 'Engenharia interna em 14 módulos independentes.' },
    { at: 0.16, phase: '02 / ARQUITETURA INTERNA', title: 'Sensor PAW3950 & PCB.', sub: 'Óptica 26K, bateria Li-Po e trilhas em ouro.' },
    { at: 0.36, phase: '03 / INTEGRAÇÃO MECÂNICA', title: 'Switches Ópticos & Scroll Ouro.', sub: 'Atuação de 0.2ms, encoder ALPS e chassi estrutural.' },
    { at: 0.65, phase: '04 / FECHAMENTO EXTERIOR', title: 'Silhueta Matte Pink.', sub: 'Polímero soft-touch acoplado sobre o dock magnético.' },
    { at: 0.81, phase: '05 / HERO REVEAL 360°', title: 'BUU-M1 em Estúdio.', sub: 'Role para montar, desmontar e girar em 360°.' },
  ];

  let lastActIdx = -1;
  function updateCaption(p) {
    let idx = 0;
    for (let i = ACTS.length - 1; i >= 0; i--) {
      if (p >= ACTS[i].at) {
        idx = i;
        break;
      }
    }
    if (idx !== lastActIdx) {
      lastActIdx = idx;
      if (phaseLabel) phaseLabel.textContent = ACTS[idx].phase;
      if (captionTitle) captionTitle.textContent = ACTS[idx].title;
      if (captionSub) captionSub.textContent = ACTS[idx].sub;
    }
  }

  function frameUrl(indexZeroBased) {
    const num = String(indexZeroBased + 1).padStart(4, '0');
    return `./assets/buu-m1-seq/frame_${num}.webp`;
  }

  function findNearestLoadedImage(index) {
    if (frames[index] && frames[index].complete && frames[index].naturalWidth > 0) {
      return frames[index];
    }
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (index - offset >= 0) {
        const prev = frames[index - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) return prev;
      }
      if (index + offset < TOTAL_FRAMES) {
        const next = frames[index + offset];
        if (next && next.complete && next.naturalWidth > 0) return next;
      }
    }
    return null;
  }

  function resizeCanvas() {
    const rect = stageEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    drawFrame(state.currentFrame);
  }

  function drawFrame(index) {
    const img = findNearestLoadedImage(index);
    const cw = canvas.width;
    const ch = canvas.height;
    if (!img || cw === 0 || ch === 0) return;

    // Match Cycles studio cyclorama background seamlessly (#c9c9c9)
    ctx.fillStyle = '#c9c9c9';
    ctx.fillRect(0, 0, cw, ch);

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.min(cw / iw, ch / ih);
    const dw = Math.round(iw * scale);
    const dh = Math.round(ih * scale);
    const dx = Math.round((cw - dw) * 0.5);
    const dy = Math.round((ch - dh) * 0.5);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function loadFrame(index, priorityCallback) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      state.loadedCount++;
      if (priorityCallback) priorityCallback();
      if (state.loadedCount === TOTAL_FRAMES) {
        state.ready = true;
      }
    };
    img.onerror = () => {
      state.loadedCount++;
    };
    img.src = frameUrl(index);
    frames[index] = img;
  }

  // Load key hero/first frame immediately, then stream all remaining frames in parallel
  const initialIndex = prefersReducedMotion ? TOTAL_FRAMES - 1 : 0;
  loadFrame(initialIndex, () => {
    if (loaderEl) loaderEl.hidden = true;
    state.ready = true;
    resizeCanvas();
  });

  // Preload milestones first (25%, 50%, 75%, 100%) so scrubbing feels instant right away
  const milestoneIndices = [0, 30, 60, 90, TOTAL_FRAMES - 1];
  for (const idx of milestoneIndices) {
    if (idx !== initialIndex) loadFrame(idx);
  }
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    if (!frames[i]) loadFrame(i);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  if (prefersReducedMotion) {
    updateCaption(1.0);
    state.currentFrame = TOTAL_FRAMES - 1;
    drawFrame(state.currentFrame);
  } else {
    updateCaption(0.0);

    const gsapLib = window.gsap;
    const ST = window.ScrollTrigger;
    if (gsapLib && ST) {
      gsapLib.registerPlugin(ST);
      const seqProxy = { frame: 0 };

      const tl = gsapLib.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            state.progress = self.progress;
            updateCaption(self.progress);
          },
        },
      });

      tl.to(seqProxy, {
        frame: TOTAL_FRAMES - 1,
        ease: 'none',
        duration: 1,
        onUpdate: () => {
          const nextIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(seqProxy.frame)));
          if (nextIdx !== state.currentFrame) {
            state.currentFrame = nextIdx;
            drawFrame(nextIdx);
          }
        },
      });

      state.tl = tl;
    }
  }

  // Expose deterministic QA API for Playwright visual gate
  window.__BUU_M1_QA__ = {
    isLoaded: () => state.loadedCount >= TOTAL_FRAMES,
    isFirstReady: () => state.ready,
    getStats: () => ({
      ready: state.ready,
      loadedCount: state.loadedCount,
      totalFrames: TOTAL_FRAMES,
      currentFrame: state.currentFrame + 1,
      progress: Number(state.progress.toFixed(3)),
    }),
    setProgress: (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      state.progress = clamped;
      const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(clamped * (TOTAL_FRAMES - 1))));
      state.currentFrame = idx;
      updateCaption(clamped);
      drawFrame(idx);
    },
  };
})();
