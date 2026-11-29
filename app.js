/* ==========================================================================
   BUU HARDWARE // APPLICATION CONTROLLER
   - 4 wireless hardware items: Mouse, Controle, Teclado, Caixa de Som
   - Synchronized Hardware Stage Actions ("Ficha técnica", "+ Cofre")
   - Desk Setup Interactive Hotspots -> instant 3D switch
   - 360° Interactive Product Detail Modal + Cofre Vault Drawer
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_THEME = "buu_archive_theme_v1";
  const STORAGE_VAULT = "buu_archive_vault_v2";

  const PRODUCTS = {
    mouse: {
      id: "mouse",
      code: "SEM FIO 2.4 GHZ",
      name: "Mouse Sem Fio + Dock",
      price: 890,
      tag: "DONGLE 2.4 GHZ · DOCK",
      description:
        "Chassi simétrico ultraleve de 49 g em rosa fosco com emblema M caligráfico e botões laterais/DPI em ouro escovado. Opera sem fio via dongle USB 2.4 GHz (8K Hz polling) e repousa sobre dock magnética com base iluminada em dourado.",
      specs: [
        "Conectividade: Wireless 2.4 GHz via Dongle USB + cabo USB-C paracord",
        "Sensor óptico PAW3950 · 30.000 DPI · 8.000 Hz sem fio",
        "Dock magnética com pinos pogo dourados e emblema M iluminado"
      ],
      optionLabel: "Versão do Mouse",
      options: ["Mouse + Dock Magnética + Dongle 2.4 GHz", "Mouse Edição Solo + Dongle 2.4 GHz"],
      img: "./assets/buu-m1-seq/frame_0120.webp"
    },
    controle: {
      id: "controle",
      code: "SEM FIO 2.4 GHZ",
      name: "Controle Sem Fio + Dock",
      price: 940,
      tag: "DUALSENSE · DONGLE 2.4 GHZ",
      description:
        "Ergonomia simétrica padrão DualSense com abas em rosa fosco, touchpad central rosa e conjunto de comando em ouro escovado (D-pad 4 vias, botões faciais, gatilhos L1/R1 e analógicos Hall-effect anti-drift). Conexão wireless 2.4 GHz via dongle USB.",
      specs: [
        "Conectividade: Dongle USB 2.4 GHz ultra-baixa latência + Bluetooth",
        "Analógicos Hall-effect simétricos com cúpulas e aros dourados",
        "Base de mesa bicolor (preto fosco + abas rosa) com carga magnética"
      ],
      optionLabel: "Configuração",
      options: ["Controle + Dock Bicolor + Dongle 2.4 GHz", "Controle Solo + Dongle 2.4 GHz"],
      img: "./assets/buu-c1-seq/frame_0120.webp"
    },
    teclado: {
      id: "teclado",
      code: "SEM FIO 2.4 GHZ",
      name: "Teclado Mecânico 75%",
      price: 1290,
      tag: "75% GASKET · DONGLE OCULTO",
      description:
        "Corpo monobloco CNC em alumínio preto anodizado com peso traseiro em latão, difusor lateral champagne e placa switch dourada. Opera sem fio com dupla bateria Li-Po e compartimento magnético oculto para o dongle USB 2.4 GHz.",
      specs: [
        "Conectividade: Wireless 2.4 GHz via Dongle + Bluetooth + USB-C",
        "Switches lineares pré-lubrificados de fábrica · PCB Hot-swap",
        "Keycaps Cherry PBT em rosa fosco, mods pretos e destaques dourados"
      ],
      optionLabel: "Perfil de Switch",
      options: ["Pink Linear 42g · Dongle 2.4 GHz", "Tactile Cream 55g · Dongle 2.4 GHz"],
      img: "./assets/buu-k1-seq/frame_0120.webp"
    },
    "caixa-de-som": {
      id: "caixa-de-som",
      code: "ÁUDIO HI-FI",
      name: "Caixa de Som Acústica",
      price: 1150,
      tag: "HI-FI · TECIDO TRAMADO",
      description:
        "Caixa cápsula vertical inclinada em 6,5° para projeção direta de mesa. Grade acústica em tecido rosa tramado com medalhão M caligráfico, anel frontal em ouro escovado, woofer de Kevlar e amplificação digital Classe-D.",
      specs: [
        "Potência: 2 × 30 W Classe-D DSP com duto bass-reflex traseiro",
        "Drivers: Woofer em Kevlar + Tweeter de cúpula em ouro",
        "Entradas: Bluetooth 5.3 sem fio · USB-C Audio · TRS 3,5 mm"
      ],
      optionLabel: "Kit de Mesa",
      options: ["Unidade Individual · Monobloco", "Par Estéreo L/R Calibrado"],
      img: "./assets/buu-s1-seq/frame_0120.webp"
    }
  };

  const HOTSPOT_INFO = {
    "caixa-de-som": {
      code: "ÁUDIO HI-FI · BLUETOOTH 5.3",
      title: "Caixa de Som Acústica",
      desc: "Corpo acústico preto fosco com aro contínuo em champagne dourado, tecido rosa tramado e medalhão M na base da grade.",
      itemId: "caixa-de-som"
    },
    teclado: {
      code: "SEM FIO 2.4 GHZ · DONGLE USB",
      title: "Teclado Mecânico 75%",
      desc: "Chassi monobloco CNC em alumínio, iluminação champagne sob as teclas PBT e compartimento oculto para o dongle 2.4 GHz.",
      itemId: "teclado"
    },
    mouse: {
      code: "SEM FIO 2.4 GHZ · DONGLE USB",
      title: "Mouse Sem Fio + Dock",
      desc: "Sensor PAW3950 sem fio via dongle USB 2.4 GHz, emblema M dourado na traseira e base magnética com contorno LED.",
      itemId: "mouse"
    },
    controle: {
      code: "SEM FIO 2.4 GHZ · DONGLE USB",
      title: "Controle Sem Fio + Dock",
      desc: "Layout PlayStation DualSense em rosa fosco e preto, comandos dourados, analógicos Hall-effect e dock bicolor inclinada.",
      itemId: "controle"
    }
  };

  // ---------- DOM Handles ----------
  const htmlEl = document.documentElement;
  const scrollProgressEl = document.getElementById("scrollProgress");

  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const menuBackdrop = document.getElementById("menuBackdrop");
  const menuDrawer = document.getElementById("menuDrawer");

  const vaultBtn = document.getElementById("vaultBtn");
  const vaultClose = document.getElementById("vaultClose");
  const vaultBackdrop = document.getElementById("vaultBackdrop");
  const vaultDrawer = document.getElementById("vaultDrawer");
  const vaultBody = document.getElementById("vaultBody");
  const vaultCount = document.getElementById("vaultCount");
  const vaultSubtotal = document.getElementById("vaultSubtotal");
  const vaultTotal = document.getElementById("vaultTotal");
  const vaultFooter = document.getElementById("vaultFooter");
  const vaultConfirmation = document.getElementById("vaultConfirmation");
  const confirmCodeEl = document.getElementById("confirmCode");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const confirmDoneBtn = document.getElementById("confirmDoneBtn");

  const hwDetailsBtn = document.getElementById("hwDetailsBtn");
  const hwAddVaultBtn = document.getElementById("hwAddVaultBtn");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const productModal = document.getElementById("productModal");
  const modalClose = document.getElementById("modalClose");
  const modalViewport = document.getElementById("modalViewport");
  const modalCard3d = document.getElementById("modalCard3d");
  const modalFrontMedia = document.getElementById("modalFrontMedia");
  const modalBackCard = document.getElementById("modalBackCard");
  const modalDegBadge = document.getElementById("modalDegBadge");
  const autoSpinBtn = document.getElementById("autoSpinBtn");
  const modalCode = document.getElementById("modalCode");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDesc = document.getElementById("modalDesc");
  const modalOptionsLabel = document.getElementById("modalOptionsLabel");
  const modalOptions = document.getElementById("modalOptions");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalAddBtn = document.getElementById("modalAddBtn");

  const hotspotCode = document.getElementById("hotspotCode");
  const hotspotTitle = document.getElementById("hotspotTitle");
  const hotspotDesc = document.getElementById("hotspotDesc");
  const hotspotExplore3dBtn = document.getElementById("hotspotExplore3dBtn");
  const hotspotInspectBtn = document.getElementById("hotspotInspectBtn");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const toastEl = document.getElementById("toast");

  // ---------- Application State ----------
  let vault = loadVault();
  let activeModalProductId = null;
  let activeModalOption = "";
  let activeHotspotKey = "teclado";
  let modalRotY = 0;
  let modalRotX = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let autoSpin = false;
  let toastTimer = null;

  function formatBRL(value) {
    return "R$ " + Number(value).toLocaleString("pt-BR");
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  function activeHardwareId() {
    if (window.__BUU_QA__ && typeof window.__BUU_QA__.getActiveItem === "function") {
      return window.__BUU_QA__.getActiveItem();
    }
    return "mouse";
  }

  // ---------- Theme Toggle ----------
  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(STORAGE_THEME) || "light";
    } catch (_) {}
    htmlEl.setAttribute("data-theme", saved);
    themeToggle?.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_THEME, next);
      } catch (_) {}
    });
  }

  // ---------- Drawers & Overlay Control ----------
  function closeAllOverlays() {
    menuDrawer?.classList.remove("is-open");
    vaultDrawer?.classList.remove("is-open");
    productModal?.classList.remove("is-open");
    menuBackdrop?.classList.remove("is-open");
    vaultBackdrop?.classList.remove("is-open");
    modalBackdrop?.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    autoSpin = false;
    autoSpinBtn?.classList.remove("is-active");
    autoSpinBtn?.setAttribute("aria-pressed", "false");
    setTimeout(() => {
      if (menuDrawer && !menuDrawer.classList.contains("is-open")) {
        menuDrawer.hidden = true;
        if (menuBackdrop) menuBackdrop.hidden = true;
      }
      if (vaultDrawer && !vaultDrawer.classList.contains("is-open")) {
        vaultDrawer.hidden = true;
        if (vaultBackdrop) vaultBackdrop.hidden = true;
      }
      if (productModal && !productModal.classList.contains("is-open")) {
        productModal.hidden = true;
        if (modalBackdrop) modalBackdrop.hidden = true;
      }
    }, 260);
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    closeAllOverlays();
    if (!menuDrawer || !menuBackdrop) return;
    menuBackdrop.hidden = false;
    menuDrawer.hidden = false;
    requestAnimationFrame(() => {
      menuBackdrop.classList.add("is-open");
      menuDrawer.classList.add("is-open");
    });
    document.body.classList.add("no-scroll");
    menuToggle?.setAttribute("aria-expanded", "true");
  }

  function openVault() {
    closeAllOverlays();
    if (!vaultDrawer || !vaultBackdrop) return;
    vaultConfirmation.hidden = true;
    vaultBody.hidden = false;
    vaultFooter.hidden = false;
    renderVault();
    vaultBackdrop.hidden = false;
    vaultDrawer.hidden = false;
    requestAnimationFrame(() => {
      vaultBackdrop.classList.add("is-open");
      vaultDrawer.classList.add("is-open");
    });
    document.body.classList.add("no-scroll");
  }

  // ---------- Cofre (Vault Persistence & UI) ----------
  function loadVault() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_VAULT) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((x) => PRODUCTS[x.id]);
    } catch (_) {
      return [];
    }
  }

  function saveVault() {
    try {
      localStorage.setItem(STORAGE_VAULT, JSON.stringify(vault));
    } catch (_) {}
  }

  function addToVault(productId, option) {
    const product = PRODUCTS[productId];
    if (!product) return;
    const chosen = option || product.options[0];
    const existing = vault.find((i) => i.id === productId && i.option === chosen);
    if (existing) {
      existing.qty += 1;
    } else {
      vault.push({ id: productId, option: chosen, qty: 1 });
    }
    saveVault();
    updateVaultBadge();
    renderVault();
    showToast(`${product.name} adicionado ao Cofre`);
  }

  function updateVaultBadge() {
    const count = vault.reduce((s, item) => s + item.qty, 0);
    if (vaultCount) vaultCount.textContent = String(count);
  }

  function renderVault() {
    if (!vaultBody) return;
    if (vault.length === 0) {
      vaultBody.innerHTML = `<div class="vault-empty">Seu Cofre está vazio.<br />Selecione qualquer item acima ou durante a inspeção 3D para adicionar.</div>`;
      if (vaultSubtotal) vaultSubtotal.textContent = formatBRL(0);
      if (vaultTotal) vaultTotal.textContent = formatBRL(0);
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    let total = 0;
    vaultBody.innerHTML = vault
      .map((entry, idx) => {
        const p = PRODUCTS[entry.id];
        if (!p) return "";
        const line = p.price * entry.qty;
        total += line;
        return `
          <div class="vault-item">
            <div class="vault-thumb"><img src="${p.img}" alt="${p.name}" /></div>
            <div>
              <div class="vault-item-top">
                <h4 class="vault-item-name">${p.name}</h4>
                <button type="button" class="vault-remove" data-remove="${idx}">Remover</button>
              </div>
              <span class="vault-item-opt">${entry.option}</span>
              <div class="vault-item-bottom">
                <div class="qty-stepper">
                  <button type="button" data-qty="${idx}" data-delta="-1" aria-label="Diminuir">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty="${idx}" data-delta="1" aria-label="Aumentar">+</button>
                </div>
                <span class="vault-item-price">${formatBRL(line)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    if (vaultSubtotal) vaultSubtotal.textContent = formatBRL(total);
    if (vaultTotal) vaultTotal.textContent = formatBRL(total);
    if (checkoutBtn) checkoutBtn.disabled = false;

    vaultBody.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        vault.splice(Number(btn.dataset.remove), 1);
        saveVault();
        updateVaultBadge();
        renderVault();
      });
    });

    vaultBody.querySelectorAll("[data-qty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.qty);
        const delta = Number(btn.dataset.delta);
        if (!vault[idx]) return;
        vault[idx].qty += delta;
        if (vault[idx].qty <= 0) vault.splice(idx, 1);
        saveVault();
        updateVaultBadge();
        renderVault();
      });
    });
  }

  // ---------- 360° Interactive Product Detail Modal ----------
  function openProductModal(productId) {
    const product = PRODUCTS[productId];
    if (!product || !productModal || !modalBackdrop) return;
    closeAllOverlays();

    activeModalProductId = productId;
    activeModalOption = product.options[0];
    modalRotY = 0;
    modalRotX = 0;

    if (modalCode) modalCode.textContent = product.code;
    if (modalTag) modalTag.textContent = product.tag;
    if (modalTitle) modalTitle.textContent = product.name;
    if (modalPrice) modalPrice.textContent = formatBRL(product.price);
    if (modalDesc) modalDesc.textContent = product.description;
    if (modalOptionsLabel) modalOptionsLabel.textContent = product.optionLabel;

    if (modalFrontMedia) {
      modalFrontMedia.innerHTML = `<img src="${product.img}" alt="${product.name}" />`;
    }

    if (modalBackCard) {
      modalBackCard.innerHTML = `
        <div class="back-card-inner">
          <div class="back-card-top">
            <span>BUU // ESPECIFICAÇÕES</span>
            <span class="jp">魔人ブウ</span>
          </div>
          <h4>${product.name}</h4>
          <ul class="back-card-list">
            ${product.specs.map((s) => `<li>${s}</li>`).join("")}
          </ul>
          <div class="back-card-foot">
            <span>Série HW · Wireless 2.4 GHz</span>
            <span>${formatBRL(product.price)}</span>
          </div>
        </div>
      `;
    }

    if (modalOptions) {
      modalOptions.innerHTML = product.options
        .map(
          (opt, i) => `
            <button type="button" class="option-pill ${i === 0 ? "is-active" : ""}" data-opt="${opt}">${opt}</button>
          `
        )
        .join("");
      modalOptions.querySelectorAll(".option-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          modalOptions.querySelectorAll(".option-pill").forEach((x) => x.classList.remove("is-active"));
          pill.classList.add("is-active");
          activeModalOption = pill.dataset.opt;
        });
      });
    }

    if (modalSpecs) {
      modalSpecs.innerHTML = product.specs.map((s) => `<li>${s}</li>`).join("");
    }

    applyModalTransform();
    modalBackdrop.hidden = false;
    productModal.hidden = false;
    requestAnimationFrame(() => {
      modalBackdrop.classList.add("is-open");
      productModal.classList.add("is-open");
    });
    document.body.classList.add("no-scroll");
  }

  function applyModalTransform() {
    if (!modalCard3d) return;
    modalCard3d.style.transform = `rotateX(${modalRotX.toFixed(1)}deg) rotateY(${modalRotY.toFixed(1)}deg)`;
    const normalized = ((Math.round(modalRotY) % 360) + 360) % 360;
    if (modalDegBadge) modalDegBadge.textContent = `${normalized}°`;
  }

  function initModal3DInteraction() {
    modalViewport?.addEventListener("pointerdown", (e) => {
      isDragging = true;
      autoSpin = false;
      autoSpinBtn?.classList.remove("is-active");
      autoSpinBtn?.setAttribute("aria-pressed", "false");
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      modalViewport.setPointerCapture(e.pointerId);
    });

    modalViewport?.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      modalRotY += dx * 0.65;
      modalRotX = Math.max(-18, Math.min(18, modalRotX - dy * 0.28));
      applyModalTransform();
    });

    const stopDrag = () => { isDragging = false; };
    modalViewport?.addEventListener("pointerup", stopDrag);
    modalViewport?.addEventListener("pointercancel", stopDrag);

    document.querySelectorAll(".spin-ctrl-btn[data-rot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        autoSpin = false;
        autoSpinBtn?.classList.remove("is-active");
        autoSpinBtn?.setAttribute("aria-pressed", "false");
        modalRotY = Number(btn.dataset.rot);
        modalRotX = 0;
        applyModalTransform();
      });
    });

    autoSpinBtn?.addEventListener("click", () => {
      autoSpin = !autoSpin;
      autoSpinBtn.classList.toggle("is-active", autoSpin);
      autoSpinBtn.setAttribute("aria-pressed", autoSpin ? "true" : "false");
    });

    (function spinTick() {
      if (autoSpin && productModal?.classList.contains("is-open") && !isDragging) {
        modalRotY += 0.55;
        applyModalTransform();
      }
      requestAnimationFrame(spinTick);
    })();
  }

  // ---------- Desk Setup Interactive Hotspots ----------
  function initHotspots() {
    const spots = document.querySelectorAll("[data-hotspot]");
    spots.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.hotspot;
        const info = HOTSPOT_INFO[key];
        if (!info) return;
        activeHotspotKey = key;
        spots.forEach((s) => s.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        if (hotspotCode) hotspotCode.textContent = info.code;
        if (hotspotTitle) hotspotTitle.textContent = info.title;
        if (hotspotDesc) hotspotDesc.textContent = info.desc;
      });
    });

    hotspotExplore3dBtn?.addEventListener("click", () => {
      const info = HOTSPOT_INFO[activeHotspotKey];
      if (!info) return;
      if (window.__BUU_QA__ && typeof window.__BUU_QA__.switchItem === "function") {
        window.__BUU_QA__.switchItem(info.itemId, { scrollIntoStage: true });
      }
    });

    hotspotInspectBtn?.addEventListener("click", () => {
      const info = HOTSPOT_INFO[activeHotspotKey];
      if (!info) return;
      openProductModal(info.itemId);
    });
  }

  // ---------- Setup Scroll Effect ----------
  function initScrollChrome() {
    const setupFrame = document.getElementById("setupFrame");
    const setupChapter = document.getElementById("chapter-setup");
    let ticking = false;

    function update() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const globalProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (scrollProgressEl) {
        scrollProgressEl.style.transform = `scaleX(${globalProgress.toFixed(4)})`;
      }
      if (setupChapter && setupFrame) {
        const rect = setupChapter.getBoundingClientRect();
        const total = Math.max(1, setupChapter.offsetHeight - window.innerHeight);
        const p = Math.max(0, Math.min(1, -rect.top / total));
        const sc = 0.94 + 0.06 * Math.min(1, p * 2.1);
        setupFrame.style.transform = `scale(${sc.toFixed(4)})`;
      }
    }

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    update();
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    menuToggle?.addEventListener("click", openMenu);
    menuClose?.addEventListener("click", closeAllOverlays);
    menuBackdrop?.addEventListener("click", closeAllOverlays);
    menuDrawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeAllOverlays));

    vaultBtn?.addEventListener("click", openVault);
    vaultClose?.addEventListener("click", closeAllOverlays);
    vaultBackdrop?.addEventListener("click", closeAllOverlays);

    modalClose?.addEventListener("click", closeAllOverlays);
    modalBackdrop?.addEventListener("click", closeAllOverlays);

    hwDetailsBtn?.addEventListener("click", () => openProductModal(activeHardwareId()));
    hwAddVaultBtn?.addEventListener("click", () => addToVault(activeHardwareId()));

    modalAddBtn?.addEventListener("click", () => {
      if (!activeModalProductId) return;
      addToVault(activeModalProductId, activeModalOption);
      openVault();
    });

    checkoutBtn?.addEventListener("click", () => {
      if (vault.length === 0) return;
      const refNum = Math.floor(1000 + Math.random() * 9000);
      if (confirmCodeEl) confirmCodeEl.textContent = `BUU-${refNum}`;
      vault = [];
      saveVault();
      updateVaultBadge();
      if (vaultBody) vaultBody.hidden = true;
      if (vaultFooter) vaultFooter.hidden = true;
      if (vaultConfirmation) vaultConfirmation.hidden = false;
    });

    confirmDoneBtn?.addEventListener("click", closeAllOverlays);

    scrollTopBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });
  }

  // ---------- Bootstrap ----------
  function init() {
    initTheme();
    updateVaultBadge();
    initModal3DInteraction();
    initHotspots();
    initScrollChrome();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
