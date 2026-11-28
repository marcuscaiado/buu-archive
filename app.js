/* ==========================================================================
   BUU ARCHIVE // 魔人ブウ — Interactive Scroll Engine, 360° Stage & Vault
   Zero-dependency vanilla ES6+ — GitHub Pages ready
   ========================================================================== */

(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BRL = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

  /* ------------------------------------------------------------------------
     BESPOKE STUDIO SVG ARTWORK FOR 1-OF-1 & DESIGNER ARCHIVE PIECES
     ------------------------------------------------------------------------ */
  const STUDIO_SVGS = {
    puffer: `
      <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Designer Round Puffer Majin Shell">
        <defs>
          <radialGradient id="pufferBg" cx="50%" cy="42%" r="62%">
            <stop offset="0%" stop-color="#f8f8fa"/>
            <stop offset="100%" stop-color="#e4e4ea"/>
          </radialGradient>
          <linearGradient id="pinkShell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ff8bc2"/>
            <stop offset="55%" stop-color="#f472b6"/>
            <stop offset="100%" stop-color="#d84c93"/>
          </linearGradient>
          <linearGradient id="goldM" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f3d97d"/>
            <stop offset="100%" stop-color="#b99022"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#pufferBg)"/>
        <g stroke="#111114" stroke-opacity="0.06" stroke-width="1">
          <line x1="0" y1="150" x2="600" y2="150"/><line x1="0" y1="300" x2="600" y2="300"/><line x1="0" y1="450" x2="600" y2="450"/>
          <line x1="150" y1="0" x2="150" y2="600"/><line x1="300" y1="0" x2="300" y2="600"/><line x1="450" y1="0" x2="450" y2="600"/>
        </g>
        <!-- Sculptural Round Puffer Silhouette -->
        <ellipse cx="300" cy="488" rx="158" ry="20" fill="#111114" opacity="0.12"/>
        <path d="M225 148 C255 128 345 128 375 148 L460 225 C488 265 492 340 468 408 L412 418 L398 310 L398 446 C350 466 250 466 202 446 L202 310 L188 418 L132 408 C108 340 112 265 140 225 Z" fill="url(#pinkShell)" stroke="#111114" stroke-width="4" stroke-linejoin="round"/>
        <!-- Baffle Quiling Lines -->
        <path d="M206 238 Q300 256 394 238" fill="none" stroke="#111114" stroke-opacity="0.22" stroke-width="3"/>
        <path d="M204 316 Q300 334 396 316" fill="none" stroke="#111114" stroke-opacity="0.22" stroke-width="3"/>
        <path d="M204 392 Q300 410 396 392" fill="none" stroke="#111114" stroke-opacity="0.22" stroke-width="3"/>
        <!-- High Collar -->
        <path d="M242 146 Q300 176 358 146 Q344 120 300 120 Q256 120 242 146 Z" fill="#141418" stroke="#111114" stroke-width="3"/>
        <!-- Center Seam & Gold M Medallion -->
        <line x1="300" y1="168" x2="300" y2="458" stroke="#111114" stroke-opacity="0.35" stroke-width="2.5"/>
        <circle cx="348" cy="212" r="20" fill="#111114" stroke="url(#goldM)" stroke-width="2.5"/>
        <text x="348" y="219" text-anchor="middle" fill="#f3d97d" font-family="Inter, sans-serif" font-weight="700" font-size="18">M</text>
        <text x="36" y="564" fill="#6e6e73" font-family="Inter, sans-serif" font-size="13" letter-spacing="3">NYLON MATTE // MAJIN SHELL 02</text>
      </svg>
    `,
    tee: `
      <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vintage 90s Bootleg Tee Majin Buu 1995">
        <defs>
          <linearGradient id="washedCharcoal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#27272e"/>
            <stop offset="100%" stop-color="#17171c"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="#101014"/>
        <rect x="28" y="28" width="544" height="544" fill="none" stroke="#2c2c35" stroke-width="1.5"/>
        <!-- Boxy Heavyweight Tee Silhouette -->
        <path d="M226 120 Q300 154 374 120 L488 184 L452 276 L396 246 L396 480 L204 480 L204 246 L148 276 L112 184 Z" fill="url(#washedCharcoal)" stroke="#3b3b46" stroke-width="3" stroke-linejoin="round"/>
        <!-- Graphic Print Frame -->
        <rect x="234" y="202" width="132" height="170" rx="6" fill="#111114" stroke="#ff5ca8" stroke-width="2"/>
        <!-- Minimalist Fat Buu Graphic Silhouette -->
        <path d="M300 226 C318 226 322 246 310 256 C336 266 344 294 334 318 C322 336 278 336 266 318 C256 294 264 266 290 256 C278 246 282 226 300 226 Z" fill="#ff5ca8"/>
        <path d="M282 292 Q290 286 298 292 M302 292 Q310 286 318 292" fill="none" stroke="#111114" stroke-width="3" stroke-linecap="round"/>
        <text x="300" y="358" text-anchor="middle" fill="#d4af37" font-family="Noto Sans JP, sans-serif" font-weight="700" font-size="16" letter-spacing="4">魔人ブウ</text>
        <text x="300" y="408" text-anchor="middle" fill="#f5f5f7" font-family="Inter, sans-serif" font-weight="700" font-size="14" letter-spacing="5">1995 ARCHIVE</text>
        <text x="48" y="552" fill="#8b8b96" font-family="Inter, sans-serif" font-size="12" letter-spacing="3">320GSM SINGLE-STITCH // 1-OF-1</text>
      </svg>
    `,
    vest: `
      <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atelier M-Crest Cape Vest">
        <defs>
          <linearGradient id="vestBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1b1b22"/>
            <stop offset="100%" stop-color="#0d0d11"/>
          </linearGradient>
          <linearGradient id="capeViolet" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#6d3b9e"/>
            <stop offset="100%" stop-color="#3c1e5c"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="#f2f2f5"/>
        <!-- Flowing Structured Cape Layer Behind -->
        <path d="M200 138 L400 138 L468 486 Q300 518 132 486 Z" fill="url(#capeViolet)" opacity="0.92"/>
        <!-- Tactical Tailored Obsidian Vest -->
        <path d="M214 132 L262 132 L300 218 L338 132 L386 132 L416 202 L386 244 L386 446 L214 446 L214 244 L184 202 Z" fill="url(#vestBody)" stroke="#111114" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Gold Piping & Belt Clasp -->
        <path d="M262 132 L300 218 L338 132" fill="none" stroke="#d4af37" stroke-width="4"/>
        <rect x="214" y="388" width="172" height="36" fill="#111114" stroke="#d4af37" stroke-width="2.5"/>
        <circle cx="300" cy="406" r="24" fill="#d4af37" stroke="#111114" stroke-width="3"/>
        <text x="300" y="414" text-anchor="middle" fill="#111114" font-family="Inter, sans-serif" font-weight="800" font-size="22">M</text>
        <text x="38" y="564" fill="#6e6e73" font-family="Inter, sans-serif" font-size="13" letter-spacing="3">ATELIER M-CREST // WOOL &amp; NYLON</text>
      </svg>
    `,
  };

  /* ------------------------------------------------------------------------
     CURATED FAT MAJIN BUU ARCHIVE CATALOG (8 PIECES — HARDWARE, APPAREL & 1-OF-1)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: "hoodie-600gsm",
      code: "#01",
      name: '600gsm Heavy Boxy Hoodie "Innocent"',
      category: "designer",
      tag: "DESIGNER",
      tagGold: false,
      price: 1490,
      mediaType: "image",
      image: "./assets/hoodie-buu.jpg",
      cropClass: "",
      optionLabel: "Tamanho (Modelagem Boxy)",
      options: ["P", "M", "G", "GG (Boxy)"],
      desc: "Moletom arquitetônico em fleece japonês 600gsm com ombros caídos, capuz duplo estruturado sem cordão e bordado M em fio dourado escovado.",
      provenance: "Lote 01/80 — Confeccionado em algodão pesado 600gsm pré-encolhido. Acabamento interno rosa chiclete fosco e costura dupla industrial.",
      specs: [
        ["Gramatura", "600gsm Fleece"],
        ["Modelagem", "Boxy Oversized"],
        ["Bordado", "Ouro Metálico M"],
        ["Lote", "Numerado 01/80"],
      ],
    },
    {
      id: "round-puffer",
      code: "#02",
      name: 'Designer Round Puffer "Majin Shell"',
      category: "designer",
      tag: "DESIGNER",
      tagGold: true,
      price: 2890,
      mediaType: "svg",
      svg: STUDIO_SVGS.puffer,
      optionLabel: "Tamanho",
      options: ["P", "M", "G", "GG"],
      desc: "Jaqueta puffer escultural sem fechamento frontal aparente, construída em nylon fosco rosa chiclete com gomos inflados que ecoam a silhueta do Majin Boo Gordo.",
      provenance: "Estudo de volume de ateliê — Enchimento térmico reciclado de alta densidade e medalhão M em liga metálica banhada a ouro.",
      specs: [
        ["Exterior", "Nylon Matte Pink"],
        ["Isolamento", "Pluma Sintética 3D"],
        ["Emblema", "Liga Ouro M-Crest"],
        ["Edição", "Atelier 2026"],
      ],
    },
    {
      id: "bootleg-tee-95",
      code: "#03",
      name: 'Vintage 90s Bootleg Tee "魔人ブウ 1995"',
      category: "1-of-1",
      tag: "魔人ブウ",
      tagGold: false,
      price: 680,
      mediaType: "svg",
      svg: STUDIO_SVGS.tee,
      optionLabel: "Tamanho",
      options: ["M (Boxy)", "G (Boxy)", "GG (Boxy)"],
      desc: "Camiseta estonada em carvão lavado 320gsm com costura single-stitch e silk-screen artesanal minimalista celebrando a primeira aparição de 魔人ブウ.",
      provenance: "Peça 1-of-1 com tingimento pigmentado manual e estampa em tinta plastisol fosca rosa chiclete e dourado envelhecido.",
      specs: [
        ["Malha", "320gsm Cardada"],
        ["Costura", "Single-Stitch 90s"],
        ["Lavagem", "Pigmento Carvão"],
        ["Tiragem", "Peça Única 1-of-1"],
      ],
    },
    {
      id: "cape-vest",
      code: "#04",
      name: "Atelier M-Crest Cape Vest",
      category: "1-of-1",
      tag: "1-OF-1",
      tagGold: true,
      price: 3450,
      mediaType: "svg",
      svg: STUDIO_SVGS.vest,
      optionLabel: "Tamanho",
      options: ["Único (Ajustável)", "Sob Medida"],
      desc: "Colete tático de alfaiataria em lã fria obsidiana integrado a uma sobreposição posterior em nylon violeta profundo e fivela frontal M em latão escovado.",
      provenance: "Construção sob encomenda em nosso estúdio — Fivela M usinada em CNC e forro interno com etiqueta numerada em tecido japonês.",
      specs: [
        ["Tecido", "Lã Fria & Nylon"],
        ["Fivela", "Latão CNC Ouro"],
        ["Forro", "Violeta Profundo"],
        ["Tiragem", "1-of-1 Sob Medida"],
      ],
    },
    {
      id: "mouse-dock",
      code: "#05",
      name: "Mouse Wireless 26K c/ Dock Magnético",
      category: "perifericos",
      tag: "HARDWARE",
      tagGold: false,
      price: 1290,
      mediaType: "image",
      image: "./assets/docks-buu.jpg",
      cropClass: "crop-mouse",
      optionLabel: "Edição",
      options: ["Edição Padrão", "Numerada 1/50"],
      desc: "Mouse gamer ultraleve de 58g em revestimento matte bubblegum pink, sensor óptico 26.000 DPI, switches ópticos de 0.2ms e dock magnético com emblema M dourado.",
      provenance: "Divisão BUU Hardware — Polling rate nativo de 4000 Hz, pés 100% PTFE virgem e base de carregamento magnético com iluminação ambiente sutil.",
      specs: [
        ["Sensor", "26.000 DPI / 650 IPS"],
        ["Peso", "58g Ultra-Leve"],
        ["Conexão", "2.4GHz 4000Hz + USB-C"],
        ["Dock", "Magnético M-Crest"],
      ],
    },
    {
      id: "controller-dock",
      code: "#06",
      name: "Controle Pro c/ Dock Magnético M-Crest",
      category: "perifericos",
      tag: "HARDWARE",
      tagGold: true,
      price: 1450,
      mediaType: "image",
      image: "./assets/docks-buu.jpg",
      cropClass: "crop-controller",
      optionLabel: "Edição",
      options: ["PC / Console Pro", "Numerada 1/50"],
      desc: "Controle sem fio de alta precisão com analógicos e gatilhos Hall Effect anti-drift, botões mecânicos táteis e base vertical magnética em acabamento obsidiana e ouro.",
      provenance: "Divisão BUU Hardware — Autonomia de 40 horas, 4 paddles traseiros programáveis e estojo rígido de viagem incluso.",
      specs: [
        ["Analógicos", "Hall Effect Zero-Drift"],
        ["Botões", "Micro-Switch Tátil"],
        ["Autonomia", "40h + Dock Indutivo"],
        ["Compatib.", "PC / BT 5.3 / 2.4GHz"],
      ],
    },
    {
      id: "keyboard-75",
      code: "#07",
      name: 'Teclado Mecânico 75% "Fat Buu Edition"',
      category: "perifericos",
      tag: "HARDWARE",
      tagGold: false,
      price: 1890,
      mediaType: "image",
      image: "./assets/setup-buu.jpg",
      cropClass: "crop-keyboard",
      optionLabel: "Switch",
      options: ["Linear Rosa 45g", "Tátil Ouro 55g"],
      desc: "Chassi em alumínio CNC anodizado 75% gasket-mount, knob rotativo em latão dourado e keycaps PBT dye-sub com sublegendas em katakana 魔人ブウ.",
      provenance: "Divisão BUU Hardware — PCB hot-swap tri-mode (USB-C, 2.4GHz, Bluetooth), espuma acústica Poron tripla e estabilizadores lubrificados manualmente.",
      specs: [
        ["Layout", "75% Compacto CNC"],
        ["Montagem", "Gasket-Mount Poron"],
        ["Keycaps", "PBT Dye-Sub JP"],
        ["Knob", "Latão Escovado"],
      ],
    },
    {
      id: "speaker-deskmat",
      code: "#08",
      name: "Caixa de Som & Deskmat M-Crest",
      category: "perifericos",
      tag: "魔人ブウ",
      tagGold: false,
      price: 1180,
      mediaType: "image",
      image: "./assets/setup-buu.jpg",
      cropClass: "crop-speaker",
      optionLabel: "Configuração",
      options: ["Combo Completo", "Apenas Caixa de Som", "Apenas Deskmat"],
      desc: "Monitor acústico compacto de mesa em rosa chiclete fosco com grade dourada escovada, acompanhado do deskmat speed/control 900×400mm com borda costurada.",
      provenance: "Divisão BUU Hardware — Driver coaxial de 30W RMS com DSP equilibrado para estúdio e superfície de microfibra hidrofóbica de 4mm.",
      specs: [
        ["Potência", "30W RMS Coaxial"],
        ["Conectiv.", "USB-C DAC / BT 5.3"],
        ["Deskmat", "900 × 400 × 4 mm"],
        ["Base", "Borracha Natural"],
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     HOTSPOT DATA FOR CHAPTER 03 (FULL DESK SETUP)
     ------------------------------------------------------------------------ */
  const HOTSPOT_INFO = {
    "mouse-dock": {
      badge: "PERIFÉRICO 01",
      title: "Mouse Wireless 26K c/ Dock",
      price: 1290,
      desc: "Chassi ultra-leve 58g em rosa chiclete fosco com base magnética M-Crest em ouro escovado e polling rate de 4000 Hz.",
      productId: "mouse-dock",
    },
    "controller-dock": {
      badge: "PERIFÉRICO 02",
      title: "Controle Pro c/ Dock Magnético",
      price: 1450,
      desc: "Analógicos Hall Effect anti-drift, switches mecânicos táteis e base vertical de carregamento por indução.",
      productId: "controller-dock",
    },
    "keyboard-75": {
      badge: "PERIFÉRICO 03",
      title: 'Teclado Mecânico 75% "Fat Buu"',
      price: 1890,
      desc: "Alumínio CNC gasket-mount com knob em latão dourado e keycaps PBT com sublegendas em katakana 魔人ブウ.",
      productId: "keyboard-75",
    },
    "speaker-deskmat": {
      badge: "PERIFÉRICO 04",
      title: "Caixa de Som Studio Matte Pink",
      price: 1180,
      desc: "Monitor acústico de mesa 30W RMS com grade em ouro escovado, DAC USB-C integrado e corpo em rosa fosco.",
      productId: "speaker-deskmat",
    },
    "deskmat": {
      badge: "PERIFÉRICO 05",
      title: "Deskmat M-Crest 900×400mm",
      price: 1180,
      desc: "Superfície híbrida speed/control de 4mm com bordas costuradas rebaixadas e emblema M discreto no canto inferior.",
      productId: "speaker-deskmat",
    },
  };

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  function loadTheme() {
    try {
      return localStorage.getItem("buu-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  }

  const state = {
    theme: loadTheme(),
    filter: "all",
    search: "",
    vault: loadVault(),
    activeModalProduct: null,
    activeModalOption: "",
    modalAngle: 0,
    modalAutoSpin: false,
    activeHotspotKey: "mouse-dock",
    lastFocusedEl: null,
    dragOffsets: {
      hardware: 0,
      apparel: 0,
    },
  };

  function loadVault() {
    try {
      const raw = localStorage.getItem("buu-vault");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveVault() {
    try {
      localStorage.setItem("buu-vault", JSON.stringify(state.vault));
    } catch {
      // Ignore storage quota errors
    }
  }

  /* ------------------------------------------------------------------------
     THEME TOGGLE (LIGHT DEFAULT / OBSIDIAN DARK PERSISTED)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem("buu-theme", state.theme);
    } catch {
      // Ignore
    }
  }

  applyTheme(state.theme);

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "light" ? "dark" : "light");
    });
  }

  /* ------------------------------------------------------------------------
     SLIDE-OUT MENU DRAWER
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const menuDrawer = document.getElementById("menuDrawer");
  const menuBackdrop = document.getElementById("menuBackdrop");

  function setMenuOpen(open) {
    menuDrawer.classList.toggle("is-open", open);
    menuDrawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      menuBackdrop.hidden = false;
      requestAnimationFrame(() => menuBackdrop.classList.add("is-open"));
      document.body.classList.add("no-scroll");
    } else {
      menuBackdrop.classList.remove("is-open");
      setTimeout(() => {
        if (!menuDrawer.classList.contains("is-open")) menuBackdrop.hidden = true;
      }, 250);
      syncBodyScrollLock();
    }
  }

  menuToggle.addEventListener("click", () => setMenuOpen(true));
  menuClose.addEventListener("click", () => setMenuOpen(false));
  menuBackdrop.addEventListener("click", () => setMenuOpen(false));
  document.querySelectorAll("[data-close-menu]").forEach((el) => {
    el.addEventListener("click", () => setMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     COFRE (VAULT) DRAWER
     ------------------------------------------------------------------------ */
  const vaultToggle = document.getElementById("vaultToggle");
  const vaultClose = document.getElementById("vaultClose");
  const vaultDrawer = document.getElementById("vaultDrawer");
  const vaultBackdrop = document.getElementById("vaultBackdrop");
  const vaultItemsEl = document.getElementById("vaultItems");
  const vaultCountEl = document.getElementById("vaultCount");
  const vaultSubtotalEl = document.getElementById("vaultSubtotal");
  const vaultTotalEl = document.getElementById("vaultTotal");
  const vaultFooterEl = document.getElementById("vaultFooter");
  const vaultReserveBtn = document.getElementById("vaultReserveBtn");
  const vaultConfirmationEl = document.getElementById("vaultConfirmation");
  const confirmCodeEl = document.getElementById("confirmCode");
  const confirmDoneBtn = document.getElementById("confirmDoneBtn");

  function setVaultOpen(open) {
    vaultDrawer.classList.toggle("is-open", open);
    vaultDrawer.setAttribute("aria-hidden", String(!open));
    vaultToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      vaultBackdrop.hidden = false;
      requestAnimationFrame(() => vaultBackdrop.classList.add("is-open"));
      document.body.classList.add("no-scroll");
    } else {
      vaultBackdrop.classList.remove("is-open");
      setTimeout(() => {
        if (!vaultDrawer.classList.contains("is-open")) vaultBackdrop.hidden = true;
      }, 250);
      syncBodyScrollLock();
    }
  }

  function syncBodyScrollLock() {
    const anyOpen =
      menuDrawer.classList.contains("is-open") ||
      vaultDrawer.classList.contains("is-open") ||
      productModal.classList.contains("is-open");
    document.body.classList.toggle("no-scroll", anyOpen);
  }

  vaultToggle.addEventListener("click", () => {
    vaultConfirmationEl.hidden = true;
    vaultItemsEl.hidden = false;
    renderVault();
    setVaultOpen(true);
  });
  vaultClose.addEventListener("click", () => setVaultOpen(false));
  vaultBackdrop.addEventListener("click", () => setVaultOpen(false));

  function addToVault(productId, option) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const chosenOption = option || product.options[0];
    const existing = state.vault.find(
      (item) => item.id === product.id && item.option === chosenOption
    );
    if (existing) {
      existing.qty += 1;
    } else {
      state.vault.push({
        id: product.id,
        option: chosenOption,
        qty: 1,
      });
    }
    saveVault();
    renderVault();
  }

  function updateVaultQty(index, delta) {
    const item = state.vault[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.vault.splice(index, 1);
    }
    saveVault();
    renderVault();
  }

  function removeVaultItem(index) {
    state.vault.splice(index, 1);
    saveVault();
    renderVault();
  }

  function renderVault() {
    const totalCount = state.vault.reduce((sum, item) => sum + item.qty, 0);
    vaultCountEl.textContent = String(totalCount);

    let subtotal = 0;
    if (state.vault.length === 0) {
      vaultItemsEl.innerHTML = `
        <div class="vault-empty">
          <p>Seu Cofre está vazio.</p>
          <p style="font-size:0.8rem;">Selecione qualquer peça no arquivo ou no setup interativo para reservar.</p>
        </div>
      `;
      vaultSubtotalEl.textContent = BRL.format(0);
      vaultTotalEl.textContent = BRL.format(0);
      vaultFooterEl.hidden = true;
      return;
    }

    vaultFooterEl.hidden = false;
    vaultItemsEl.innerHTML = state.vault
      .map((entry, idx) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return "";
        const lineTotal = product.price * entry.qty;
        subtotal += lineTotal;
        const thumbMarkup =
          product.mediaType === "image"
            ? `<img src="${product.image}" alt="${product.name}" class="${product.cropClass}" />`
            : product.svg;
        return `
          <div class="vault-item">
            <div class="vault-thumb">${thumbMarkup}</div>
            <div>
              <div class="vault-item-top">
                <h3 class="vault-item-name">${product.name}</h3>
                <button type="button" class="vault-remove" data-vault-remove="${idx}">Remover</button>
              </div>
              <span class="vault-item-opt">${entry.option}</span>
              <div class="vault-item-bottom">
                <div class="qty-stepper" aria-label="Quantidade">
                  <button type="button" data-vault-qty="${idx}" data-delta="-1" aria-label="Diminuir">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-vault-qty="${idx}" data-delta="1" aria-label="Aumentar">+</button>
                </div>
                <span class="vault-item-price">${BRL.format(lineTotal)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    vaultSubtotalEl.textContent = BRL.format(subtotal);
    vaultTotalEl.textContent = BRL.format(subtotal);
  }

  vaultItemsEl.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-vault-remove]");
    if (removeBtn) {
      removeVaultItem(Number(removeBtn.dataset.vaultRemove));
      return;
    }
    const qtyBtn = e.target.closest("[data-vault-qty]");
    if (qtyBtn) {
      updateVaultQty(Number(qtyBtn.dataset.vaultQty), Number(qtyBtn.dataset.delta));
    }
  });

  vaultReserveBtn.addEventListener("click", () => {
    if (state.vault.length === 0) return;
    const rand = Math.floor(1000 + Math.random() * 9000);
    confirmCodeEl.textContent = `BUU-2026-${rand}`;
    state.vault = [];
    saveVault();
    renderVault();
    vaultItemsEl.hidden = true;
    vaultFooterEl.hidden = true;
    vaultConfirmationEl.hidden = false;
  });

  confirmDoneBtn.addEventListener("click", () => {
    setVaultOpen(false);
  });

  renderVault();

  /* ------------------------------------------------------------------------
     AIDN.JP-INSPIRED KINETIC ARCHIVE GRID (#contents)
     ------------------------------------------------------------------------ */
  const contentsGrid = document.getElementById("contentsGrid");
  const emptyState = document.getElementById("emptyState");
  const archiveSearch = document.getElementById("archiveSearch");
  const resetFiltersBtn = document.getElementById("resetFilters");
  const filterPills = document.querySelectorAll(".filter-pill");

  function renderArchiveGrid() {
    const query = state.search.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchesCat = state.filter === "all" || p.category === state.filter;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${p.code} ${p.name} ${p.tag} ${p.desc} ${p.provenance}`.toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      contentsGrid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    contentsGrid.innerHTML = filtered
      .map((p) => {
        const mediaMarkup =
          p.mediaType === "image"
            ? `<img src="${p.image}" alt="${p.name}" class="${p.cropClass}" loading="lazy" />`
            : p.svg;
        return `
          <button type="button" class="tile" data-product-id="${p.id}" aria-label="Inspecionar ${p.name}">
            <div class="tile-media">
              <span class="tile-index">${p.code}</span>
              ${mediaMarkup}
              <span class="tile-corner-tag ${p.tagGold ? "is-gold" : ""}">${p.tag}</span>
            </div>
            <div class="tile-meta">
              <span class="tile-name">${p.name}</span>
              <span class="tile-price">${BRL.format(p.price)}</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.filter = pill.dataset.filter;
      filterPills.forEach((b) => {
        const active = b === pill;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderArchiveGrid();
    });
  });

  archiveSearch.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderArchiveGrid();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.filter = "all";
    state.search = "";
    archiveSearch.value = "";
    filterPills.forEach((b) => {
      const active = b.dataset.filter === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderArchiveGrid();
  });

  contentsGrid.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-product-id]");
    if (tile) {
      openProductModal(tile.dataset.productId);
    }
  });

  renderArchiveGrid();

  /* ------------------------------------------------------------------------
     INTERACTIVE 360° PRODUCT MODAL
     ------------------------------------------------------------------------ */
  const productModal = document.getElementById("productModal");
  const productModalBackdrop = document.getElementById("productModalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalFrontFace = document.getElementById("modalFrontFace");
  const modalBackFace = document.getElementById("modalBackFace");
  const modalSpinStage = document.getElementById("modalSpinStage");
  const modalSpinCard = document.getElementById("modalSpinCard");
  const modalDegBadge = document.getElementById("modalDegBadge");
  const spinLeftBtn = document.getElementById("spinLeftBtn");
  const spinRightBtn = document.getElementById("spinRightBtn");
  const spinAutoBtn = document.getElementById("spinAutoBtn");
  const spinResetBtn = document.getElementById("spinResetBtn");

  const modalCode = document.getElementById("modalCode");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDesc = document.getElementById("modalDesc");
  const modalOptionLabel = document.getElementById("modalOptionLabel");
  const modalOptions = document.getElementById("modalOptions");
  const modalProvenance = document.getElementById("modalProvenance");
  const modalAddVault = document.getElementById("modalAddVault");

  function setModalAngle(deg) {
    state.modalAngle = deg;
    const norm = ((Math.round(deg) % 360) + 360) % 360;
    modalSpinCard.style.transform = `rotateY(${deg.toFixed(1)}deg)`;
    modalDegBadge.textContent = `${norm}°`;
  }

  function setModalAutoSpin(active) {
    state.modalAutoSpin = Boolean(active);
    spinAutoBtn.classList.toggle("is-active", state.modalAutoSpin);
    spinAutoBtn.setAttribute("aria-pressed", String(state.modalAutoSpin));
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.lastFocusedEl = document.activeElement;
    state.activeModalProduct = product;
    state.activeModalOption = product.options[0];
    setModalAutoSpin(false);
    setModalAngle(0);

    modalCode.textContent = product.code;
    modalTag.textContent = product.tag;
    modalTitle.textContent = product.name;
    modalPrice.textContent = BRL.format(product.price);
    modalDesc.textContent = product.desc;
    modalOptionLabel.textContent = product.optionLabel;
    modalProvenance.textContent = product.provenance;
    modalAddVault.textContent = "Adicionar ao Cofre";

    modalFrontFace.innerHTML =
      product.mediaType === "image"
        ? `<img src="${product.image}" alt="${product.name}" class="${product.cropClass}" />`
        : product.svg;

    modalBackFace.innerHTML = `
      <div class="back-spec-sheet">
        <div class="back-emblem">M</div>
        <span class="back-eyebrow">BUU ARCHIVE ${product.code} // 魔人ブウ</span>
        <h3>${product.name}</h3>
        <dl class="back-specs">
          ${product.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
        </dl>
      </div>
    `;

    modalOptions.innerHTML = product.options
      .map(
        (opt, i) => `
        <button type="button" class="option-pill ${i === 0 ? "is-selected" : ""}" data-opt="${opt}">${opt}</button>
      `
      )
      .join("");

    productModalBackdrop.hidden = false;
    productModal.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      if (productModal.getAttribute("aria-hidden") !== "false") return;
      productModalBackdrop.classList.add("is-open");
      productModal.classList.add("is-open");
      modalClose.focus();
    });
    document.body.classList.add("no-scroll");
  }

  function closeProductModal() {
    setModalAutoSpin(false);
    productModal.classList.remove("is-open");
    productModalBackdrop.classList.remove("is-open");
    productModal.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      if (!productModal.classList.contains("is-open")) {
        productModalBackdrop.hidden = true;
      }
    }, 240);
    syncBodyScrollLock();
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  modalOptions.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-opt]");
    if (!btn) return;
    state.activeModalOption = btn.dataset.opt;
    modalOptions.querySelectorAll(".option-pill").forEach((el) => {
      el.classList.toggle("is-selected", el === btn);
    });
  });

  modalAddVault.addEventListener("click", () => {
    if (!state.activeModalProduct) return;
    addToVault(state.activeModalProduct.id, state.activeModalOption);
    modalAddVault.textContent = "Adicionado ao Cofre ✓";
    setTimeout(() => {
      closeProductModal();
      vaultConfirmationEl.hidden = true;
      vaultItemsEl.hidden = false;
      setVaultOpen(true);
    }, 340);
  });

  modalClose.addEventListener("click", closeProductModal);
  productModalBackdrop.addEventListener("click", closeProductModal);

  spinLeftBtn.addEventListener("click", () => {
    setModalAutoSpin(false);
    setModalAngle(state.modalAngle - 45);
  });

  spinRightBtn.addEventListener("click", () => {
    setModalAutoSpin(false);
    setModalAngle(state.modalAngle + 45);
  });

  spinResetBtn.addEventListener("click", () => {
    setModalAutoSpin(false);
    setModalAngle(0);
  });

  spinAutoBtn.addEventListener("click", () => {
    setModalAutoSpin(!state.modalAutoSpin);
  });

  // Pointer drag + keyboard 360° on Modal Stage
  (() => {
    let dragging = false;
    let startX = 0;
    let startAngle = 0;

    modalSpinStage.addEventListener("pointerdown", (e) => {
      dragging = true;
      setModalAutoSpin(false);
      startX = e.clientX;
      startAngle = state.modalAngle;
      modalSpinStage.setPointerCapture(e.pointerId);
    });

    modalSpinStage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      setModalAngle(startAngle + dx * 0.7);
    });

    const endDrag = () => {
      dragging = false;
    };
    modalSpinStage.addEventListener("pointerup", endDrag);
    modalSpinStage.addEventListener("pointercancel", endDrag);

    modalSpinStage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setModalAutoSpin(false);
        setModalAngle(state.modalAngle - 20);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setModalAutoSpin(false);
        setModalAngle(state.modalAngle + 20);
      }
    });
  })();

  /* ------------------------------------------------------------------------
     CHAPTER 03 INTERACTIVE HOTSPOTS
     ------------------------------------------------------------------------ */
  const hotspotBtns = document.querySelectorAll(".hotspot");
  const hotspotBadge = document.getElementById("hotspotBadge");
  const hotspotPrice = document.getElementById("hotspotPrice");
  const hotspotTitle = document.getElementById("hotspotTitle");
  const hotspotDesc = document.getElementById("hotspotDesc");
  const hotspotOpenModal = document.getElementById("hotspotOpenModal");
  const hotspotQuickAdd = document.getElementById("hotspotQuickAdd");

  function selectHotspot(key, activeBtn) {
    const info = HOTSPOT_INFO[key];
    if (!info) return;
    state.activeHotspotKey = key;
    hotspotBadge.textContent = info.badge;
    hotspotPrice.textContent = BRL.format(info.price);
    hotspotTitle.textContent = info.title;
    hotspotDesc.textContent = info.desc;
    hotspotQuickAdd.textContent = "+ Cofre";

    hotspotBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn === activeBtn);
    });
  }

  hotspotBtns.forEach((btn) => {
    const key = btn.dataset.hotspotVariant || btn.dataset.hotspotId;
    btn.addEventListener("click", () => selectHotspot(key, btn));
    btn.addEventListener("mouseenter", () => selectHotspot(key, btn));
  });

  hotspotOpenModal.addEventListener("click", () => {
    const info = HOTSPOT_INFO[state.activeHotspotKey];
    if (info) openProductModal(info.productId);
  });

  hotspotQuickAdd.addEventListener("click", () => {
    const info = HOTSPOT_INFO[state.activeHotspotKey];
    if (!info) return;
    addToVault(info.productId);
    hotspotQuickAdd.textContent = "No Cofre ✓";
    setTimeout(() => {
      hotspotQuickAdd.textContent = "+ Cofre";
    }, 1100);
  });

  /* ------------------------------------------------------------------------
     INTERACTIVE DRAG 360° ON CHAPTER 01 & CHAPTER 02 STAGES
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-drag-stage]").forEach((viewport) => {
    const key = viewport.dataset.dragStage;
    let dragging = false;
    let startX = 0;
    let startOffset = 0;

    viewport.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      startOffset = state.dragOffsets[key] || 0;
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      state.dragOffsets[key] = startOffset + dx * 0.65;
    });

    const endDrag = () => {
      dragging = false;
    };
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    viewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        state.dragOffsets[key] = (state.dragOffsets[key] || 0) - 20;
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        state.dragOffsets[key] = (state.dragOffsets[key] || 0) + 20;
      }
    });
  });

  /* ------------------------------------------------------------------------
     CHAPTER 01: EXPLODED MECHANICAL HARDWARE ASSEMBLIES (BUU-M1 & BUU-C1)
     5 distinct precision-drawn shaded layers per device
     ------------------------------------------------------------------------ */
  const HW_ASSEMBLIES = {
    mouse: {
      steps: ["Dock", "Base 26K", "PCB", "Internos", "Carcaça"],
      callouts: [
        { kicker: "01.A // ÓPTICA", title: "Sensor Óptico 26K", sub: "650 IPS + skates PTFE virgem", lockAt: 0.44 },
        { kicker: "01.B // PCB & ATUAÇÃO", title: "Switches Ópticos 0.2ms", sub: "Trilhas ouro + 90M cliques", lockAt: 0.54 },
        { kicker: "01.C // ENERGIA", title: "Dock Magnético M-Crest", sub: "Pinos pogo banhados a ouro", lockAt: 0.34 },
        { kicker: "01.D // EXTERIOR", title: "Chassi Matte Pink", sub: "Polímero soft-touch 58g", lockAt: 0.72 },
      ],
      layers: [
        {
          // 1. Dock Magnético M-Crest
          name: "Dock Magnético M-Crest",
          explodedY: 112,
          explodedZ: -70,
          explodedX: 0,
          start: 0.22,
          end: 0.34,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="mDockTop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#2c2c35"/>
                  <stop offset="55%" stop-color="#17171d"/>
                  <stop offset="100%" stop-color="#0d0d11"/>
                </linearGradient>
                <linearGradient id="mGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f7e291"/>
                  <stop offset="50%" stop-color="#d4af37"/>
                  <stop offset="100%" stop-color="#8f6c10"/>
                </linearGradient>
              </defs>
              <!-- Obsidian Magnetic Cradle Base -->
              <path d="M124 236 C124 218 164 206 220 206 C276 206 316 218 316 236 L326 260 C326 278 278 292 220 292 C162 292 114 278 114 260 Z" fill="url(#mDockTop)" stroke="#3b3b46" stroke-width="1.5"/>
              <ellipse cx="220" cy="236" rx="94" ry="26" fill="#1b1b22" stroke="url(#mGold)" stroke-width="1.6" stroke-opacity="0.7"/>
              <!-- Magnetic recess + 2 Gold Pogo Charging Pins -->
              <ellipse cx="220" cy="234" rx="54" ry="14" fill="#101014" stroke="#2c2c35" stroke-width="1.2"/>
              <circle cx="206" cy="234" r="4.2" fill="url(#mGold)"/>
              <circle cx="234" cy="234" r="4.2" fill="url(#mGold)"/>
              <circle cx="206" cy="234" r="7.5" fill="none" stroke="#d4af37" stroke-opacity="0.35" stroke-width="1"/>
              <circle cx="234" cy="234" r="7.5" fill="none" stroke="#d4af37" stroke-opacity="0.35" stroke-width="1"/>
              <!-- Front Brushed Gold M-Crest -->
              <circle cx="220" cy="272" r="12" fill="#111114" stroke="url(#mGold)" stroke-width="1.8"/>
              <text x="220" y="276.5" text-anchor="middle" fill="#f7e291" font-family="Inter, sans-serif" font-weight="800" font-size="11.5">M</text>
              <!-- Subtle Pink Ambient Underglow Line -->
              <path d="M142 280 Q220 296 298 280" fill="none" stroke="#ff5ca8" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
            </svg>
          `,
        },
        {
          // 2. Chassi Inferior + Sensor Óptico 26K
          name: "Chassi Inferior + Sensor Óptico 26K",
          explodedY: 56,
          explodedZ: -26,
          explodedX: -10,
          start: 0.30,
          end: 0.44,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="mBase" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#272730"/>
                  <stop offset="100%" stop-color="#131318"/>
                </linearGradient>
                <radialGradient id="sensorGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ff8bc2"/>
                  <stop offset="55%" stop-color="#ff5ca8"/>
                  <stop offset="100%" stop-color="#ff5ca8" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <!-- Bottom Plate -->
              <path d="M156 176 C156 130 184 102 220 102 C256 102 284 130 284 176 C284 214 260 236 220 236 C180 236 156 214 156 176 Z" fill="url(#mBase)" stroke="#444452" stroke-width="1.5"/>
              <!-- Virgin PTFE Skates (Top & Bottom arcs) -->
              <path d="M188 118 Q220 106 252 118 Q248 128 220 124 Q192 128 188 118 Z" fill="#f2f2f6" opacity="0.92"/>
              <path d="M186 218 Q220 232 254 218 Q248 210 220 214 Q192 210 186 218 Z" fill="#f2f2f6" opacity="0.92"/>
              <!-- 26K Optical Sensor Module -->
              <circle cx="220" cy="172" r="24" fill="url(#sensorGlow)" opacity="0.6"/>
              <rect x="206" y="158" width="28" height="28" rx="6" fill="#0d0d11" stroke="#d4af37" stroke-width="1.5"/>
              <circle cx="220" cy="172" r="7.5" fill="#ff5ca8" stroke="#ffffff" stroke-width="1.2"/>
              <circle cx="220" cy="172" r="2.8" fill="#ffffff"/>
              <!-- Magnetic Contact Ring -->
              <circle cx="206" cy="204" r="3" fill="#d4af37"/>
              <circle cx="234" cy="204" r="3" fill="#d4af37"/>
            </svg>
          `,
        },
        {
          // 3. PCB + Switches Ópticos 0.2ms
          name: "PCB + Switches Ópticos 0.2ms",
          explodedY: 4,
          explodedZ: 18,
          explodedX: 12,
          start: 0.40,
          end: 0.54,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <!-- Dark Matte PCB Board -->
              <path d="M168 172 C168 134 190 112 220 112 C250 112 272 134 272 172 C272 202 252 220 220 220 C188 220 168 202 168 172 Z" fill="#14161c" stroke="#d4af37" stroke-opacity="0.65" stroke-width="1.3"/>
              <!-- Precision Gold Traces -->
              <g stroke="#d4af37" stroke-width="1.15" fill="none" opacity="0.72">
                <path d="M192 146 V164 L212 176"/>
                <path d="M248 146 V164 L228 176"/>
                <path d="M220 130 V158"/>
                <path d="M188 192 H208 L216 184"/>
                <path d="M252 192 H232 L224 184"/>
              </g>
              <!-- Dual Optical Micro-Switches (Left & Right) -->
              <rect x="180" y="124" width="22" height="24" rx="3" fill="#23232c" stroke="#ff5ca8" stroke-width="1.4"/>
              <rect x="187" y="120" width="8" height="6" rx="1.5" fill="#ff5ca8"/>
              <rect x="238" y="124" width="22" height="24" rx="3" fill="#23232c" stroke="#ff5ca8" stroke-width="1.4"/>
              <rect x="245" y="120" width="8" height="6" rx="1.5" fill="#ff5ca8"/>
              <!-- Optical Encoder & MCU -->
              <rect x="208" y="168" width="24" height="22" rx="3" fill="#1e1e26" stroke="#d4af37" stroke-width="1.2"/>
              <text x="220" y="182" text-anchor="middle" fill="#f7e291" font-family="Inter, sans-serif" font-weight="700" font-size="6.8">26K</text>
              <circle cx="220" cy="204" r="3" fill="#ff5ca8"/>
            </svg>
          `,
        },
        {
          // 4. Scroll Wheel + Bateria Ultra-Leve
          name: "Scroll Wheel + Bateria Ultra-Leve",
          explodedY: -50,
          explodedZ: 62,
          explodedX: -8,
          start: 0.50,
          end: 0.63,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="wheelMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#8f6c10"/>
                  <stop offset="45%" stop-color="#f7e291"/>
                  <stop offset="100%" stop-color="#9e7a18"/>
                </linearGradient>
                <linearGradient id="battCell" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#2e2e38"/>
                  <stop offset="100%" stop-color="#17171e"/>
                </linearGradient>
              </defs>
              <!-- Machined Gold & Rubber Scroll Wheel -->
              <rect x="211" y="114" width="18" height="40" rx="9" fill="url(#wheelMetal)" stroke="#111114" stroke-width="1.5"/>
              <g stroke="#111114" stroke-opacity="0.45" stroke-width="1.4">
                <line x1="214" y1="122" x2="226" y2="122"/>
                <line x1="214" y1="128" x2="226" y2="128"/>
                <line x1="214" y1="134" x2="226" y2="134"/>
                <line x1="214" y1="140" x2="226" y2="140"/>
                <line x1="214" y1="146" x2="226" y2="146"/>
              </g>
              <!-- Ultra-Light Li-Po Internal Cell -->
              <rect x="192" y="168" width="56" height="44" rx="7" fill="url(#battCell)" stroke="#ff5ca8" stroke-opacity="0.7" stroke-width="1.3"/>
              <text x="220" y="188" text-anchor="middle" fill="#f5f5f7" font-family="Inter, sans-serif" font-weight="700" font-size="8.5" letter-spacing="1">300mAh</text>
              <text x="220" y="200" text-anchor="middle" fill="#ff8bc2" font-family="Inter, sans-serif" font-weight="600" font-size="6.8" letter-spacing="1.2">85H ULTRA-LIGHT</text>
            </svg>
          `,
        },
        {
          // 5. Carcaça Superior Matte Pink
          name: "Carcaça Superior Matte Pink",
          explodedY: -108,
          explodedZ: 108,
          explodedX: 0,
          start: 0.59,
          end: 0.72,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="pinkMouseShell" x1="15%" y1="0%" x2="85%" y2="100%">
                  <stop offset="0%" stop-color="#ff99cb"/>
                  <stop offset="48%" stop-color="#f472b6"/>
                  <stop offset="100%" stop-color="#c93c82"/>
                </linearGradient>
                <linearGradient id="shellHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
                  <stop offset="45%" stop-color="#ffffff" stop-opacity="0.06"/>
                  <stop offset="100%" stop-color="#111114" stop-opacity="0.18"/>
                </linearGradient>
              </defs>
              <!-- Sculpted Matte Bubblegum Pink Top Shell -->
              <path d="M150 174 C150 116 178 88 220 88 C262 88 290 116 290 174 C290 218 264 242 220 242 C176 242 150 218 150 174 Z" fill="url(#pinkMouseShell)" stroke="#111114" stroke-opacity="0.35" stroke-width="1.8"/>
              <path d="M152 174 C152 118 180 90 220 90 C260 90 288 118 288 174 C288 216 262 240 220 240 C178 240 152 216 152 174 Z" fill="url(#shellHighlight)"/>
              <!-- Split Primary Button Seam + Scroll Cutout -->
              <path d="M154 156 Q220 166 286 156" fill="none" stroke="#111114" stroke-opacity="0.28" stroke-width="1.6"/>
              <line x1="220" y1="89" x2="220" y2="160" stroke="#111114" stroke-opacity="0.28" stroke-width="1.6"/>
              <rect x="212" y="112" width="16" height="36" rx="8" fill="#141418" stroke="#d4af37" stroke-width="1.2"/>
              <rect x="215" y="117" width="10" height="26" rx="5" fill="#d4af37" opacity="0.88"/>
              <!-- Side Thumb Buttons (Left Edge) -->
              <rect x="145" y="152" width="6" height="18" rx="3" fill="#18181f"/>
              <rect x="145" y="174" width="6" height="18" rx="3" fill="#18181f"/>
              <!-- Subtle Brushed Gold M Emblem on Palm Rest -->
              <circle cx="220" cy="204" r="14" fill="#111114" fill-opacity="0.86" stroke="#f7e291" stroke-width="1.5"/>
              <text x="220" y="209" text-anchor="middle" fill="#f7e291" font-family="Inter, sans-serif" font-weight="800" font-size="13">M</text>
            </svg>
          `,
        },
      ],
    },

    controller: {
      steps: ["Dock Pro", "Traseira", "PCB Hall", "Botões Ouro", "Faceplate"],
      callouts: [
        { kicker: "01.A // ANTI-DRIFT", title: "Módulos Hall-Effect", sub: "Sensores magnéticos sem desgaste", lockAt: 0.54 },
        { kicker: "01.B // ATUAÇÃO", title: "Gatilhos & Botões Ouro", sub: "Micro-switches táteis + D-Pad CNC", lockAt: 0.63 },
        { kicker: "01.C // ENERGIA", title: "Dock Magnético Pro", sub: "Base vertical + contatos dourados", lockAt: 0.34 },
        { kicker: "01.D // EXTERIOR", title: "Faceplate Matte Pink", sub: "Encaixe magnético soft-touch", lockAt: 0.72 },
      ],
      layers: [
        {
          // 1. Dock Magnético Pro
          name: "Dock Magnético Pro",
          explodedY: 112,
          explodedZ: -70,
          explodedX: 0,
          start: 0.22,
          end: 0.34,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="cDock" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#2b2b34"/>
                  <stop offset="100%" stop-color="#0f0f14"/>
                </linearGradient>
                <linearGradient id="cGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f7e291"/>
                  <stop offset="100%" stop-color="#9e7a18"/>
                </linearGradient>
              </defs>
              <!-- Wide Controller Cradle Dock -->
              <path d="M132 232 L308 232 L330 274 C330 286 286 296 220 296 C154 296 110 286 110 274 Z" fill="url(#cDock)" stroke="#3e3e4b" stroke-width="1.5"/>
              <rect x="164" y="220" width="112" height="22" rx="11" fill="#141419" stroke="url(#cGold)" stroke-width="1.4"/>
              <!-- 3 Gold Charging Contacts -->
              <circle cx="204" cy="231" r="3.6" fill="url(#cGold)"/>
              <circle cx="220" cy="231" r="3.6" fill="url(#cGold)"/>
              <circle cx="236" cy="231" r="3.6" fill="url(#cGold)"/>
              <!-- Gold M-Crest -->
              <circle cx="220" cy="272" r="12" fill="#111114" stroke="url(#cGold)" stroke-width="1.6"/>
              <text x="220" y="276.5" text-anchor="middle" fill="#f7e291" font-family="Inter, sans-serif" font-weight="800" font-size="11.5">M</text>
              <path d="M138 286 Q220 299 302 286" fill="none" stroke="#ff5ca8" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
            </svg>
          `,
        },
        {
          // 2. Chassi Traseiro + Paddles
          name: "Chassi Traseiro + Paddles",
          explodedY: 56,
          explodedZ: -26,
          explodedX: -10,
          start: 0.30,
          end: 0.44,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <!-- Obsidian Ergonomic Rear Grip Shell -->
              <path d="M142 110 C172 98 268 98 298 110 C328 122 352 178 346 218 C342 238 320 244 304 226 L276 196 L164 196 L136 226 C120 244 98 238 94 218 C88 178 112 122 142 110 Z" fill="#18181f" stroke="#3c3c48" stroke-width="1.6"/>
              <!-- 4 Rear Metallic Paddles -->
              <path d="M160 156 L194 148 L190 162 L156 170 Z" fill="#d4af37" opacity="0.88"/>
              <path d="M164 176 L196 170 L192 182 L160 188 Z" fill="#b48f22" opacity="0.85"/>
              <path d="M280 156 L246 148 L250 162 L284 170 Z" fill="#d4af37" opacity="0.88"/>
              <path d="M276 176 L244 170 L248 182 L280 188 Z" fill="#b48f22" opacity="0.85"/>
              <!-- Rear Dock Contacts -->
              <rect x="200" y="190" width="40" height="8" rx="4" fill="#101014" stroke="#d4af37" stroke-width="1"/>
            </svg>
          `,
        },
        {
          // 3. PCB + Módulos Hall-Effect
          name: "PCB + Módulos Hall-Effect",
          explodedY: 4,
          explodedZ: 18,
          explodedX: 12,
          start: 0.40,
          end: 0.54,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <!-- Controller Mainboard -->
              <path d="M148 120 H292 L314 176 L274 192 H166 L126 176 Z" fill="#13161d" stroke="#d4af37" stroke-opacity="0.7" stroke-width="1.3"/>
              <!-- Gold Circuit Traces -->
              <g stroke="#d4af37" stroke-width="1.15" fill="none" opacity="0.7">
                <path d="M166 150 H204 L214 160"/>
                <path d="M274 150 H236 L226 160"/>
                <path d="M220 126 V180"/>
              </g>
              <!-- Dual Magnetic Hall-Effect Analog Modules -->
              <rect x="148" y="138" width="28" height="28" rx="5" fill="#23232c" stroke="#ff5ca8" stroke-width="1.5"/>
              <circle cx="162" cy="152" r="7" fill="#ff5ca8" opacity="0.85"/>
              <rect x="242" y="156" width="28" height="28" rx="5" fill="#23232c" stroke="#ff5ca8" stroke-width="1.5"/>
              <circle cx="256" cy="170" r="7" fill="#ff5ca8" opacity="0.85"/>
              <!-- Central MCU -->
              <rect x="206" y="142" width="28" height="24" rx="4" fill="#1d1d25" stroke="#d4af37" stroke-width="1.2"/>
              <text x="220" y="157" text-anchor="middle" fill="#f7e291" font-family="Inter, sans-serif" font-weight="700" font-size="6.8">HALL</text>
            </svg>
          `,
        },
        {
          // 4. Gatilhos Adaptativos + D-Pad & Botões Dourados
          name: "Gatilhos Adaptativos + Botões Dourados",
          explodedY: -50,
          explodedZ: 62,
          explodedX: -8,
          start: 0.50,
          end: 0.63,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="btnGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f9e69f"/>
                  <stop offset="100%" stop-color="#b48d1e"/>
                </linearGradient>
              </defs>
              <!-- Top Adaptive Triggers (L2 / R2) -->
              <path d="M138 106 Q164 92 192 104 L188 118 L138 118 Z" fill="url(#btnGold)" stroke="#111114" stroke-width="1.3"/>
              <path d="M302 106 Q276 92 248 104 L252 118 L302 118 Z" fill="url(#btnGold)" stroke="#111114" stroke-width="1.3"/>
              <!-- Precision CNC D-Pad -->
              <path d="M180 160 H190 V170 H200 V180 H190 V190 H180 V180 H170 V170 H180 Z" fill="url(#btnGold)" stroke="#111114" stroke-width="1.2"/>
              <!-- 4 Majin Gold Face Buttons -->
              <circle cx="282" cy="136" r="7.5" fill="url(#btnGold)" stroke="#111114" stroke-width="1.2"/>
              <circle cx="298" cy="150" r="7.5" fill="url(#btnGold)" stroke="#111114" stroke-width="1.2"/>
              <circle cx="282" cy="164" r="7.5" fill="url(#btnGold)" stroke="#111114" stroke-width="1.2"/>
              <circle cx="266" cy="150" r="7.5" fill="url(#btnGold)" stroke="#111114" stroke-width="1.2"/>
              <!-- Dual Thumbstick Caps -->
              <circle cx="162" cy="148" r="14" fill="#18181f" stroke="#d4af37" stroke-width="2"/>
              <circle cx="256" cy="172" r="14" fill="#18181f" stroke="#d4af37" stroke-width="2"/>
            </svg>
          `,
        },
        {
          // 5. Faceplate Matte Pink
          name: "Faceplate Matte Pink",
          explodedY: -108,
          explodedZ: 108,
          explodedX: 0,
          start: 0.59,
          end: 0.72,
          svg: `
            <svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="pinkCtrlShell" x1="12%" y1="0%" x2="88%" y2="100%">
                  <stop offset="0%" stop-color="#ff99cb"/>
                  <stop offset="50%" stop-color="#f472b6"/>
                  <stop offset="100%" stop-color="#c93c82"/>
                </linearGradient>
              </defs>
              <!-- Sculpted Matte Bubblegum Pink Faceplate -->
              <path d="M140 108 C170 96 270 96 300 108 C332 120 356 178 348 220 C344 242 320 248 302 228 L274 198 L166 198 L138 228 C120 248 96 242 92 220 C84 178 108 120 140 108 Z" fill="url(#pinkCtrlShell)" stroke="#111114" stroke-opacity="0.34" stroke-width="1.8"/>
              <!-- Stick & Button Cutouts with Seated Controls Visible -->
              <circle cx="162" cy="148" r="15" fill="#141418" stroke="#d4af37" stroke-width="1.6"/>
              <circle cx="162" cy="148" r="10" fill="#23232c"/>
              <circle cx="256" cy="172" r="15" fill="#141418" stroke="#d4af37" stroke-width="1.6"/>
              <circle cx="256" cy="172" r="10" fill="#23232c"/>
              <!-- D-Pad & Gold Buttons Peek -->
              <path d="M181 162 H189 V170 H197 V178 H189 V186 H181 V178 H173 V170 H181 Z" fill="#141418" stroke="#f7e291" stroke-width="1"/>
              <circle cx="282" cy="136" r="6.5" fill="#f7e291" stroke="#111114" stroke-width="1"/>
              <circle cx="297" cy="150" r="6.5" fill="#f7e291" stroke="#111114" stroke-width="1"/>
              <circle cx="282" cy="164" r="6.5" fill="#f7e291" stroke="#111114" stroke-width="1"/>
              <circle cx="267" cy="150" r="6.5" fill="#f7e291" stroke="#111114" stroke-width="1"/>
              <!-- Center Home M-Crest Button -->
              <circle cx="220" cy="144" r="13" fill="#111114" stroke="#f7e291" stroke-width="1.6"/>
              <text x="220" y="148.5" text-anchor="middle" fill="#f7e291" font-family="Inter, sans-serif" font-weight="800" font-size="12">M</text>
            </svg>
          `,
        },
      ],
    },
  };

  let activeHwMode = "mouse";
  const hwStackEl = document.getElementById("hwStack");
  const hwStepStripEl = document.getElementById("hwStepStrip");
  const hwSwitchBtns = document.querySelectorAll("[data-hw-mode]");
  const hwCalloutEls = Array.from(document.querySelectorAll("[data-hw-callout]"));
  let hwLayerEls = [];
  let hwStepEls = [];

  function mountHardwareMode(mode) {
    const config = HW_ASSEMBLIES[mode];
    if (!config || !hwStackEl) return;
    activeHwMode = mode;
    state.dragOffsets.hardware = 0;

    hwSwitchBtns.forEach((btn) => {
      const isActive = btn.dataset.hwMode === mode;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    hwStackEl.innerHTML = config.layers
      .map(
        (layer, idx) => `
        <div class="hw-layer" data-hw-layer="${idx}" aria-label="${layer.name}">
          ${layer.svg}
        </div>
      `
      )
      .join("");
    hwLayerEls = Array.from(hwStackEl.querySelectorAll("[data-hw-layer]"));

    if (hwStepStripEl) {
      hwStepStripEl.innerHTML = config.steps
        .map(
          (label, idx) =>
            `<span class="hw-step" data-hw-step="${idx}"><i>${idx + 1}</i><em>${label}</em></span>`
        )
        .join("");
      hwStepEls = Array.from(hwStepStripEl.querySelectorAll("[data-hw-step]"));
    }

    hwCalloutEls.forEach((el, idx) => {
      const data = config.callouts[idx];
      if (!data) return;
      const kicker = el.querySelector("[data-hw-kicker]");
      const title = el.querySelector("[data-hw-title]");
      const sub = el.querySelector("[data-hw-sub]");
      if (kicker) kicker.textContent = data.kicker;
      if (title) title.textContent = data.title;
      if (sub) sub.textContent = data.sub;
    });
  }

  hwSwitchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.hwMode !== activeHwMode) {
        mountHardwareMode(btn.dataset.hwMode);
      }
    });
  });

  mountHardwareMode("mouse");

  /* ------------------------------------------------------------------------
     60FPS SCROLL-DRIVEN ASSEMBLY & 360° SPIN ENGINE (requestAnimationFrame)
     Inertial Lerp Damping (GSAP ScrollTrigger-style silky scrub)
     ------------------------------------------------------------------------ */
  const scrollProgressEl = document.getElementById("scrollProgress");
  const chapters = Array.from(document.querySelectorAll("[data-chapter]")).map((el) => ({
    el,
    type: el.dataset.chapter,
    callouts: Array.from(el.querySelectorAll("[data-callout]")),
    spinCard: el.querySelector("[data-spin-card]"),
    hwCamera: el.querySelector("[data-hw-camera]"),
    hwShadow: el.querySelector("[data-hw-shadow]"),
    hwLockRing: el.querySelector("[data-hw-lock-ring]"),
    specular: el.querySelector("[data-specular]"),
    ringFill: el.querySelector("[data-ring-fill]"),
    degReadout: el.querySelector("[data-deg-readout]"),
    phaseLabel: el.querySelector("[data-phase-label]"),
    setupZoom: el.querySelector("[data-setup-zoom]"),
    hotspotLayer: el.querySelector("[data-hotspot-layer]"),
    smoothP: 0,
    smoothDrag: 0,
  }));

  function clamp(v, min = 0, max = 1) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeOutBackSubtle(t) {
    const c1 = 0.65;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  const RING_CIRCUMFERENCE = 97.4;

  function updateFrame() {
    // 1. Global Scroll Hairline
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const globalP = clamp(window.scrollY / maxScroll);
    scrollProgressEl.style.transform = `scaleX(${globalP.toFixed(4)})`;

    // 2. Modal Auto-Spin (if active)
    if (state.modalAutoSpin && productModal.classList.contains("is-open")) {
      setModalAngle(state.modalAngle + 0.85);
    }

    // 3. Sticky Scroll Chapters
    if (!REDUCED_MOTION) {
      const vh = window.innerHeight;

      for (const ch of chapters) {
        const rect = ch.el.getBoundingClientRect();
        const scrollable = Math.max(1, ch.el.offsetHeight - vh);
        const targetP = clamp(-rect.top / scrollable, 0, 1);

        // Smooth inertial lerp damping (silky ScrollTrigger-like scrub)
        ch.smoothP = Math.abs(targetP - ch.smoothP) < 0.0004 ? targetP : lerp(ch.smoothP, targetP, 0.12);
        const targetDrag = state.dragOffsets[ch.type] || 0;
        ch.smoothDrag = Math.abs(targetDrag - ch.smoothDrag) < 0.05 ? targetDrag : lerp(ch.smoothDrag, targetDrag, 0.16);
        const p = ch.smoothP;

        if (ch.type === "hardware") {
          const config = HW_ASSEMBLIES[activeHwMode];

          // Phase A (0 -> 0.22): Zoom-In into Isometric Exploded Inspection
          const zoomInP = easeOutCubic(clamp(p / 0.22, 0, 1));
          // Phase C (0.72 -> 1.0): Zoom-Out + 360° Showcase Spin
          const spinP = easeInOutQuad(clamp((p - 0.72) / 0.28, 0, 1));
          const zoomOutP = easeOutCubic(clamp((p - 0.72) / 0.18, 0, 1));

          const camScale = lerp(0.95, 1.18, zoomInP) - lerp(0, 0.18, zoomOutP);
          const camRotateX = lerp(8, 16, zoomInP) - lerp(0, 10, zoomOutP);
          const baseRotateY = lerp(-8, -22, zoomInP) + lerp(0, 22, zoomOutP);
          const totalDeg = baseRotateY + spinP * 360 + ch.smoothDrag;

          if (ch.hwCamera) {
            ch.hwCamera.style.transform = `scale(${camScale.toFixed(3)}) rotateX(${camRotateX.toFixed(2)}deg) rotateY(${totalDeg.toFixed(1)}deg)`;
          }

          // Phase B (0.22 -> 0.72): Sequential 5-Layer Snap Assembly
          config.layers.forEach((layer, idx) => {
            const node = hwLayerEls[idx];
            if (!node) return;
            const localRaw = clamp((p - layer.start) / (layer.end - layer.start), 0, 1);
            const seated = localRaw > 0 ? easeOutBackSubtle(localRaw) : 0;
            const spread = 1 - seated;

            // Slight extra separation during 0->0.22 zoom-in inspection
            const inspectBoost = 0.85 + 0.15 * zoomInP;
            const tx = layer.explodedX * spread * inspectBoost;
            const ty = layer.explodedY * spread * inspectBoost;
            const tz = layer.explodedZ * spread * inspectBoost;
            node.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px)`;

            const stepEl = hwStepEls[idx];
            if (stepEl) {
              stepEl.classList.toggle("is-locked", localRaw >= 0.94);
            }
          });

          // Leader Callout Highlight & Subtle Drift
          hwCalloutEls.forEach((el, idx) => {
            const cData = config.callouts[idx];
            if (!cData) return;
            const isLocked = p >= cData.lockAt;
            el.classList.toggle("is-locked", isLocked);
            const fade = clamp(0.45 + zoomInP * 0.55 - spinP * 0.35, 0.55, 1);
            el.style.opacity = fade.toFixed(3);
          });

          // Subtle Lock Pulse Ring when Final Top Shell Seats (0.69 -> 0.80)
          if (ch.hwLockRing) {
            const pulseP = clamp((p - 0.69) / 0.11, 0, 1);
            const pulseAlpha = pulseP > 0 && pulseP < 1 ? Math.sin(pulseP * Math.PI) * 0.85 : 0;
            const pulseScale = 0.68 + pulseP * 0.62;
            ch.hwLockRing.style.opacity = pulseAlpha.toFixed(3);
            ch.hwLockRing.style.transform = `translate(-50%, -50%) rotateX(72deg) scale(${pulseScale.toFixed(3)})`;
          }

          if (ch.hwShadow) {
            const shadowScale = 0.86 + 0.16 * clamp((p - 0.22) / 0.5, 0, 1);
            ch.hwShadow.style.transform = `translateX(-50%) rotateX(78deg) translateZ(-40px) scale(${shadowScale.toFixed(3)})`;
          }

          // Ring & Degree Telemetry
          const displayDeg = ((Math.round(spinP * 360 + ch.smoothDrag) % 360) + 360) % 360;
          if (ch.degReadout) ch.degReadout.textContent = `${displayDeg}°`;
          if (ch.ringFill) {
            const ringProgress = (displayDeg / 360) * RING_CIRCUMFERENCE;
            ch.ringFill.style.strokeDashoffset = (RING_CIRCUMFERENCE - ringProgress).toFixed(2);
          }

          if (ch.phaseLabel) {
            if (p < 0.22) {
              ch.phaseLabel.textContent = "01 / ZOOM EXPLODIDO — 5 CAMADAS";
            } else if (p < 0.72) {
              ch.phaseLabel.textContent = "02 / ENCAIXE SEQUENCIAL DAS PEÇAS";
            } else {
              ch.phaseLabel.textContent = "03 / ZOOM-OUT & ROTAÇÃO 360°";
            }
          }
        } else if (ch.type === "apparel") {
          // Phase 1 (0 -> 0.65): Exploded Callouts converge smoothly into locked positions
          const assembleP = easeOutCubic(clamp(p / 0.65, 0, 1));
          const spreadFactor = 1 - assembleP;

          for (const node of ch.callouts) {
            const dx = Number(node.dataset.dx || 0) * spreadFactor;
            const dy = Number(node.dataset.dy || 0) * spreadFactor;
            const scale = 0.92 + 0.08 * assembleP;
            const opacity = clamp(0.18 + assembleP * 0.82, 0, 1);
            node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            node.style.opacity = opacity.toFixed(3);
          }

          // Phase 2 (0.65 -> 1.0): Smooth 360° 3D Showcase Spin + Interactive Drag Offset
          const spinP = easeInOutQuad(clamp((p - 0.65) / 0.35, 0, 1));
          const totalDeg = spinP * 360 + ch.smoothDrag;
          const cardScale = 0.94 + 0.06 * assembleP;

          if (ch.spinCard) {
            ch.spinCard.style.transform = `scale(${cardScale.toFixed(3)}) rotateY(${totalDeg.toFixed(1)}deg)`;
          }

          if (ch.specular) {
            const sweepX = -120 + spinP * 240;
            ch.specular.style.transform = `translateX(${sweepX.toFixed(1)}%)`;
          }

          const displayDeg = ((Math.round(totalDeg) % 360) + 360) % 360;
          if (ch.degReadout) ch.degReadout.textContent = `${displayDeg}°`;
          if (ch.ringFill) {
            const ringProgress = (displayDeg / 360) * RING_CIRCUMFERENCE;
            ch.ringFill.style.strokeDashoffset = (RING_CIRCUMFERENCE - ringProgress).toFixed(2);
          }

          if (ch.phaseLabel) {
            ch.phaseLabel.textContent =
              p < 0.62 ? "01 / CONSTRUÇÃO DA SILHUETA" : "02 / ROTAÇÃO 360° EM ESTÚDIO";
          }
        } else if (ch.type === "setup") {
          // Chapter 03: Detail Zoom Out (1.36 -> 1.0) + Hotspot Reveal
          const zoomP = easeOutCubic(clamp(p / 0.68, 0, 1));
          const scale = 1.36 - 0.36 * zoomP;
          const translateY = (1 - zoomP) * 4;
          if (ch.setupZoom) {
            ch.setupZoom.style.transform = `scale(${scale.toFixed(3)}) translate3d(0, ${translateY.toFixed(1)}%, 0)`;
          }

          const pinsP = clamp((p - 0.45) / 0.3, 0, 1);
          if (ch.hotspotLayer) {
            ch.hotspotLayer.style.opacity = pinsP.toFixed(3);
            ch.hotspotLayer.style.pointerEvents = pinsP > 0.4 ? "auto" : "none";
          }

          if (ch.phaseLabel) {
            ch.phaseLabel.textContent =
              p < 0.52 ? "01 / ENQUADRAMENTO DO SETUP" : "02 / EXPLORAÇÃO DOS PERIFÉRICOS";
          }
        }
      }
    } else {
      // Under prefers-reduced-motion, still honor user-initiated drag/keyboard 360° rotation
      for (const ch of chapters) {
        if (ch.type === "hardware") {
          const totalDeg = state.dragOffsets.hardware || 0;
          if (ch.hwCamera) {
            ch.hwCamera.style.transform = `rotateY(${totalDeg.toFixed(1)}deg)`;
          }
          const displayDeg = ((Math.round(totalDeg) % 360) + 360) % 360;
          if (ch.degReadout) ch.degReadout.textContent = `${displayDeg}°`;
          if (ch.ringFill) {
            const ringProgress = (displayDeg / 360) * RING_CIRCUMFERENCE;
            ch.ringFill.style.strokeDashoffset = (RING_CIRCUMFERENCE - ringProgress).toFixed(2);
          }
        } else if (ch.type === "apparel") {
          const totalDeg = state.dragOffsets.apparel || 0;
          if (ch.spinCard) {
            ch.spinCard.style.transform = `rotateY(${totalDeg.toFixed(1)}deg)`;
          }
          const displayDeg = ((Math.round(totalDeg) % 360) + 360) % 360;
          if (ch.degReadout) ch.degReadout.textContent = `${displayDeg}°`;
          if (ch.ringFill) {
            const ringProgress = (displayDeg / 360) * RING_CIRCUMFERENCE;
            ch.ringFill.style.strokeDashoffset = (RING_CIRCUMFERENCE - ringProgress).toFixed(2);
          }
        }
      }
    }

    requestAnimationFrame(updateFrame);
  }

  requestAnimationFrame(updateFrame);

  /* ------------------------------------------------------------------------
     KEYBOARD ACCESSIBILITY (ESCAPE CLOSES MODALS / DRAWERS)
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (
      productModal.classList.contains("is-open") ||
      productModal.getAttribute("aria-hidden") === "false"
    ) {
      closeProductModal();
    } else if (
      vaultDrawer.classList.contains("is-open") ||
      vaultDrawer.getAttribute("aria-hidden") === "false"
    ) {
      setVaultOpen(false);
    } else if (
      menuDrawer.classList.contains("is-open") ||
      menuDrawer.getAttribute("aria-hidden") === "false"
    ) {
      setMenuOpen(false);
    }
  });
})();
