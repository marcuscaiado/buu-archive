/* ==========================================================================
   BUU HARDWARE // MULTI-ITEM 120-FRAME CYCLES SEQUENCE ENGINE
   Renders smooth GPU-raytraced Blender Cycles 120-frame disassembly & 360°
   orbits across all 4 hardware items: Mouse, Controle, Teclado, Caixa de Som.
   ========================================================================== */

(function () {
  "use strict";

  const TOTAL_FRAMES = 120;

  const ITEMS = {
    mouse: {
      id: "mouse",
      title: "Mouse Sem Fio + Dock",
      dir: "./assets/buu-m1-seq",
      phases: [
        { max: 0.20, label: "01 · Vista Explodida — Sem Fio 2.4 GHz", sub: "Chassi fosco, dongle 2.4 GHz nano USB, bateria Li-Po e sensor óptico PAW3950." },
        { max: 0.42, label: "02 · Eletrônica & Switches Ópticos", sub: "PCB blackout com componentes SMD dourados, encoder ALPS e micro-switches." },
        { max: 0.62, label: "03 · Carcaça Rosa Fosca & Emblema M", sub: "Pás duplas ergonômicas, botões laterais e botão DPI em ouro escovado." },
        { max: 0.80, label: "04 · Base Magnética Iluminada", sub: "Encaixe inclinado sobre os pinos pogo dourados com LED contínuo na base." },
        { max: 1.00, label: "05 · Órbita Final 360°", sub: "Silhueta fechada com emblema M iluminado na base e acabamento contínuo." }
      ]
    },
    controle: {
      id: "controle",
      title: "Controle Sem Fio + Dock",
      dir: "./assets/buu-c1-seq",
      phases: [
        { max: 0.20, label: "01 · Vista Explodida — Sem Fio 2.4 GHz", sub: "Motores hápticos duplos, bateria Li-Po, PCB e dongle USB 2.4 GHz de baixa latência." },
        { max: 0.42, label: "02 · Módulos Hall-Effect & Gatilhos", sub: "Gimbals magnéticos anti-drift, gatilhos adaptativos e ombreiras L1/R1 douradas." },
        { max: 0.62, label: "03 · Design Bicolor & Touchpad", sub: "Abas frontais em rosa fosco com touchpad central, chin preto fosco e botões dourados." },
        { max: 0.80, label: "04 · Dock Magnética Bicolor", sub: "Descanso automático na base curva com laterais rosa e carregamento sem cabo." },
        { max: 1.00, label: "05 · Órbita Final 360°", sub: "Controle completo em postura ergonômica sobre a base magnética." }
      ]
    },
    teclado: {
      id: "teclado",
      title: "Teclado Mecânico 75%",
      dir: "./assets/buu-k1-seq",
      phases: [
        { max: 0.20, label: "01 · Vista Explodida — Sem Fio 2.4 GHz", sub: "Base CNC com peso em latão, espuma Poron, dupla bateria Li-Po e dongle 2.4 GHz." },
        { max: 0.42, label: "02 · PCB Hot-Swap & Placa Champagne", sub: "Circuito hot-swap, difusor dourado interno e estabilizadores banhados a ouro." },
        { max: 0.62, label: "03 · Switches Lineares & Monobloco", sub: "79 switches acoplados sob o quadro CNC em alumínio com barra lateral dourada." },
        { max: 0.80, label: "04 · Keycaps PBT com Legendas Nítidas", sub: "Teclas Esc, Enter, setas em ouro escovado e fileira alfanumérica rosa fosca." },
        { max: 1.00, label: "05 · Órbita Final 360°", sub: "Teclado 75% sem fio fechado em ângulo de digitação de 6,2°." }
      ]
    },
    "caixa-de-som": {
      id: "caixa-de-som",
      title: "Caixa de Som Acústica",
      dir: "./assets/buu-s1-seq",
      phases: [
        { max: 0.20, label: "01 · Vista Explodida — Arquitetura Hi-Fi", sub: "Pedestal isolador, placa traseira com potenciômetro, amp Classe-D e espuma interna." },
        { max: 0.42, label: "02 · Motor Magnético & Woofer Kevlar", sub: "Bobina de cobre, ímã de neodímio, cone de Kevlar e tweeter em cúpula dourada." },
        { max: 0.62, label: "03 · Aro Frontal Champagne Gold", sub: "Baffle selado com anel oval contínuo em alumínio dourado escovado." },
        { max: 0.80, label: "04 · Grade Acústica em Tecido & Medalhão M", sub: "Trama têxtil rosa fina com emblema caligráfico M em ouro sobre disco fosco." },
        { max: 1.00, label: "05 · Órbita Final 360°", sub: "Monitor compacto inclinado a 6,5° pronto para a bancada." }
      ]
    }
  };

  const ALIASES = {
    "mouse": "mouse",
    "m1": "mouse",
    "mouse-dock": "mouse",
    "controle": "controle",
    "c1": "controle",
    "controller-dock": "controle",
    "teclado": "teclado",
    "k1": "teclado",
    "keyboard-75": "teclado",
    "caixa-de-som": "caixa-de-som",
    "caixa": "caixa-de-som",
    "s1": "caixa-de-som",
    "speaker-deskmat": "caixa-de-som"
  };

  function pad4(n) {
    return String(n).padStart(4, "0");
  }

  function resolveItemId(raw) {
    if (!raw) return "mouse";
    const k = String(raw).trim().toLowerCase();
    return ALIASES[k] || "mouse";
  }

  function detectInitialItem() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("item")) return resolveItemId(params.get("item"));
      const hash = window.location.hash.replace("#", "").trim().toLowerCase();
      if (ALIASES[hash]) return ALIASES[hash];
    } catch (_) {}
    return "mouse";
  }

  function initBuuHardwareSequences() {
    const chapter = document.getElementById("chapter-hardware");
    const stage = document.getElementById("buuM1Stage");
    const canvas = document.getElementById("buuM1Canvas");
    const loaderEl = document.getElementById("buuM1Loader");
    const titleEl = document.getElementById("hwCaptionTitle");
    const subEl = document.getElementById("hwCaptionSub");
    const phaseEl = chapter ? chapter.querySelector("[data-phase-label]") : null;
    const progressFillEl = document.getElementById("hwProgressFill");

    if (!chapter || !stage || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let activeItemId = detectInitialItem();
    let progress = prefersReduced ? 1.0 : 0.0;
    let manualOverride = false;
    let rafId = 0;

    // In-memory frame & load promise cache per item ID
    const store = {};

    function ensureStore(itemId) {
      if (store[itemId]) return store[itemId];
      const cfg = ITEMS[itemId];
      const entry = {
        cfg,
        frames: new Array(TOTAL_FRAMES),
        loadedCount: 0,
        firstReady: false,
        allReady: false,
        preloading: false,
        firstPromise: null,
        fullPromise: null
      };
      store[itemId] = entry;
      return entry;
    }

    function loadSingleFrame(entry, idx) {
      if (entry.frames[idx] && entry.frames[idx].complete && entry.frames[idx].naturalWidth > 0) {
        return Promise.resolve(entry.frames[idx]);
      }
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (!entry.frames[idx]) {
            entry.frames[idx] = img;
            entry.loadedCount++;
          } else {
            entry.frames[idx] = img;
          }
          if (entry.loadedCount >= TOTAL_FRAMES) {
            entry.allReady = true;
          }
          resolve(img);
        };
        img.onerror = () => {
          resolve(null);
        };
        img.src = `${entry.cfg.dir}/frame_${pad4(idx + 1)}.webp`;
      });
    }

    function preloadItem(itemId) {
      const entry = ensureStore(itemId);
      if (entry.fullPromise) return entry.fullPromise;
      entry.preloading = true;

      // Priority load hero (frame 120) & exploded start (frame 1) first for instant visual response
      entry.firstPromise = Promise.all([
        loadSingleFrame(entry, 0),
        loadSingleFrame(entry, TOTAL_FRAMES - 1)
      ]).then(() => {
        entry.firstReady = !!(entry.frames[0] || entry.frames[TOTAL_FRAMES - 1]);
        if (itemId === activeItemId) {
          if (loaderEl) loaderEl.style.display = "none";
          scheduleDraw();
        }
      });

      entry.fullPromise = entry.firstPromise.then(async () => {
        const batchSize = 8;
        for (let i = 1; i < TOTAL_FRAMES - 1; i += batchSize) {
          const jobs = [];
          for (let j = i; j < Math.min(i + batchSize, TOTAL_FRAMES - 1); j++) {
            jobs.push(loadSingleFrame(entry, j));
          }
          await Promise.all(jobs);
          if (itemId === activeItemId && entry.loadedCount > 2) {
            scheduleDraw();
          }
        }
        entry.allReady = true;
        if (itemId === activeItemId) {
          if (loaderEl) loaderEl.style.display = "none";
          scheduleDraw();
        }
        return entry;
      });

      return entry.fullPromise;
    }

    function resizeCanvas() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function getScrollProgress() {
      const rect = chapter.getBoundingClientRect();
      const scrollable = Math.max(1, chapter.offsetHeight - window.innerHeight);
      const scrolled = -rect.top;
      return Math.max(0, Math.min(1, scrolled / scrollable));
    }

    function updateCaptions(itemId, p) {
      const cfg = ITEMS[itemId];
      if (!cfg) return;
      if (titleEl) titleEl.textContent = cfg.title;
      const ph = cfg.phases.find((x) => p <= x.max) || cfg.phases[cfg.phases.length - 1];
      if (phaseEl) phaseEl.textContent = ph.label;
      if (subEl) subEl.textContent = ph.sub;
      if (progressFillEl) progressFillEl.style.width = `${Math.round(p * 100)}%`;
    }

    function nearestLoadedFrame(entry, targetIdx) {
      if (entry.frames[targetIdx] && entry.frames[targetIdx].naturalWidth > 0) {
        return entry.frames[targetIdx];
      }
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (targetIdx - d >= 0 && entry.frames[targetIdx - d] && entry.frames[targetIdx - d].naturalWidth > 0) {
          return entry.frames[targetIdx - d];
        }
        if (targetIdx + d < TOTAL_FRAMES && entry.frames[targetIdx + d] && entry.frames[targetIdx + d].naturalWidth > 0) {
          return entry.frames[targetIdx + d];
        }
      }
      return null;
    }

    function drawFrame() {
      rafId = 0;
      resizeCanvas();

      const entry = ensureStore(activeItemId);
      const p = prefersReduced ? 1.0 : (manualOverride ? progress : getScrollProgress());
      progress = p;
      updateCaptions(activeItemId, p);

      const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(p * (TOTAL_FRAMES - 1))));
      const img = nearestLoadedFrame(entry, frameIdx);
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;

      // Match studio light-gray surface seamlessly before drawing centered frame
      ctx.fillStyle = "#cccccc";
      ctx.fillRect(0, 0, cw, ch);

      const scale = Math.min(cw / iw, ch / ih);
      const dw = Math.round(iw * scale);
      const dh = Math.round(ih * scale);
      const dx = Math.round((cw - dw) * 0.5);
      const dy = Math.round((ch - dh) * 0.5);
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function scheduleDraw() {
      if (!rafId) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    function syncActiveUI(itemId) {
      document.querySelectorAll("[data-switch-item]").forEach((el) => {
        const match = resolveItemId(el.getAttribute("data-switch-item")) === itemId;
        el.classList.toggle("is-active", match);
        if (el.hasAttribute("aria-selected")) {
          el.setAttribute("aria-selected", match ? "true" : "false");
        }
      });
      document.querySelectorAll("[data-item-card]").forEach((el) => {
        const match = resolveItemId(el.getAttribute("data-item-card")) === itemId;
        el.classList.toggle("is-active", match);
      });
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("item", itemId);
        history.replaceState(null, "", url.toString());
      } catch (_) {}
      window.dispatchEvent(new CustomEvent("buu:itemchange", { detail: { itemId } }));
    }

    function getChapterTop() {
      return Math.max(0, Math.round(chapter.getBoundingClientRect().top + window.scrollY));
    }

    async function switchItem(rawId, opts = {}) {
      const nextId = resolveItemId(rawId);
      activeItemId = nextId;
      manualOverride = false;
      progress = prefersReduced ? 1.0 : 0.0;
      syncActiveUI(nextId);
      updateCaptions(nextId, progress);

      const entry = ensureStore(nextId);
      if (!entry.firstReady && loaderEl) {
        loaderEl.style.display = "grid";
      }

      const targetTop = getChapterTop();
      const shouldReset = opts.resetStage !== false;
      if (shouldReset && window.scrollY > targetTop) {
        window.scrollTo({ top: targetTop, behavior: "instant" });
      } else if (opts.scrollIntoStage) {
        window.scrollTo({ top: targetTop, behavior: prefersReduced ? "instant" : "smooth" });
      }

      if (entry.firstReady) {
        drawFrame();
      }

      const fullP = preloadItem(nextId);
      await entry.firstPromise;
      scheduleDraw();
      if (opts.waitFull) {
        await fullP;
      }
      return entry;
    }

    // Bind item switcher clicks across header nav, stage pills, and hero selector cards
    document.querySelectorAll("[data-switch-item], [data-item-card]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const raw = el.getAttribute("data-switch-item") || el.getAttribute("data-item-card");
        if (!raw) return;
        if (el.tagName === "A") e.preventDefault();
        const shouldScroll =
          el.hasAttribute("data-item-card") ||
          el.closest(".header-nav") ||
          el.closest("#menuDrawer") ||
          el.closest(".hw-stage-tabs");
        switchItem(raw, { scrollIntoStage: Boolean(shouldScroll), resetStage: true });
      });
    });

    window.addEventListener("scroll", () => {
      if (manualOverride) manualOverride = false;
      scheduleDraw();
    }, { passive: true });
    window.addEventListener("resize", scheduleDraw, { passive: true });

    // Initialize primary active item immediately and background-warm remaining 3 items
    syncActiveUI(activeItemId);
    preloadItem(activeItemId).then(() => {
      Object.keys(ITEMS).forEach((k) => {
        if (k !== activeItemId) preloadItem(k);
      });
    });

    const qaApi = {
      switchItem: (id, opts) => switchItem(id, opts || { waitFull: true }),
      getActiveItem: () => activeItemId,
      listItems: () => Object.keys(ITEMS),
      isLoaded: () => ensureStore(activeItemId).allReady,
      isFirstReady: () => ensureStore(activeItemId).firstReady,
      getStats: () => {
        const entry = ensureStore(activeItemId);
        return {
          activeItem: activeItemId,
          loadedCount: entry.loadedCount,
          total: TOTAL_FRAMES,
          progress,
          frameIndex: Math.round(progress * (TOTAL_FRAMES - 1))
        };
      },
      setProgress: (p) => {
        manualOverride = true;
        progress = Math.max(0, Math.min(1, Number(p) || 0));
        drawFrame();
        return Math.round(progress * (TOTAL_FRAMES - 1));
      }
    };

    window.__BUU_QA__ = qaApi;
    window.__BUU_M1_QA__ = qaApi;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBuuHardwareSequences);
  } else {
    initBuuHardwareSequences();
  }
})();
