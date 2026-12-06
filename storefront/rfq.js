/* ==========================================================================
   JollyRx B2B Pharma Masked-Catalog Storefront — Smooth UI & RFQ Engine
   Zero overlap · 3-column desktop grid · GPU-smooth ambient motion & ripples
   Strict masked-only specs · Zero client secrets · Published Creator bridge
   ========================================================================== */
(function () {
  "use strict";

  var CONFIG = {
    CREATOR_RFQ_EMBED_URL:
      "https://creatorapp.zohopublic.in/b.ruthvik070502/jollyrx-vault/form-embed/RFQ_Inquiry/CZ8OaPQURpwTHCJhSY84rxSpg9hxgKK0gWHSbSnmQSU0ZHxGdA2CQf4mhBav4FaNzaPCsqFbf69RSq9DtXvPaFGnsCRKS0ueXKqM",
    CATALOG_PATH: "/collections/masked-partner-catalog",
    HERO_TITLE: "Verified Pharma Contract Manufacturing Partners, Identity-Protected.",
    NODE_REGEX: /\b(NODE-[A-Z]{2}-[0-9]{2})\b/i
  };

  var MASKED_SPECS = {
    "NODE-BD-01": {
      molecule: "Metformin HCl 500mg",
      dosageForm: "Tablets",
      certification: "WHO-GMP",
      moq: "500,000 units",
      slug: "/products/node-bd-01-metformin-hcl-500mg-tablets"
    },
    "NODE-GJ-02": {
      molecule: "Ceftriaxone 1g",
      dosageForm: "Injectables",
      certification: "Schedule M",
      moq: "100,000 vials",
      slug: "/products/node-gj-02-ceftriaxone-1g-injectables"
    },
    "NODE-HP-03": {
      molecule: "Pantoprazole 40mg",
      dosageForm: "Injectables",
      certification: "WHO-GMP, Schedule M",
      moq: "150,000 vials",
      slug: "/products/node-hp-03-pantoprazole-40mg-injectables"
    }
  };

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isMobile = window.innerWidth < 768;
  var lastFocusedEl = null;

  /* 1. OLIVE PROGRESS BAR & SMOOTH PAGE TRANSITIONS */
  function initProgressBar() {
    if (document.getElementById("jrx-progress-bar")) return;
    var bar = document.createElement("div");
    bar.id = "jrx-progress-bar";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    bar.classList.add("is-active");
    requestAnimationFrame(function () { bar.style.width = "74%"; });
    function finish() {
      bar.style.width = "100%";
      setTimeout(function () {
        bar.classList.remove("is-active");
        bar.style.width = "0%";
      }, 300);
    }
    window.addEventListener("load", finish);
    setTimeout(finish, 700);
  }

  function pulseProgressBar(start) {
    var bar = document.getElementById("jrx-progress-bar");
    if (!bar) return;
    if (start) {
      bar.classList.add("is-active");
      bar.style.width = "70%";
    } else {
      bar.style.width = "100%";
      setTimeout(function () {
        bar.classList.remove("is-active");
        bar.style.width = "0%";
      }, 280);
    }
  }

  function initPageTransitions() {
    if (prefersReducedMotion) return;
    document.addEventListener("click", function (e) {
      var link = e.target.closest && e.target.closest("a[href]");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;
      var href = link.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || href.indexOf("javascript:") === 0 || href.indexOf("mailto:") === 0) return;
      try {
        var target = new URL(href, window.location.origin);
        if (target.origin !== window.location.origin) return;
        if (target.pathname === window.location.pathname && target.search === window.location.search) {
          if (target.hash) {
            var anchorEl = document.querySelector(target.hash);
            if (anchorEl) {
              e.preventDefault();
              anchorEl.scrollIntoView({ behavior: "smooth" });
            }
          }
          return;
        }
        e.preventDefault();
        pulseProgressBar(true);
        document.body.classList.add("jrx-page-leaving");
        setTimeout(function () { window.location.href = target.href; }, 220);
      } catch (_) {}
    });
  }

  /* 2. AMBIENT ORGANIC BACKGROUND, PARALLAX & INTERACTIVE CLICK RIPPLES */
  function initAmbientBackground() {
    if (document.getElementById("jrx-ambient-bg")) return;
    var bg = document.createElement("div");
    bg.id = "jrx-ambient-bg";
    bg.setAttribute("aria-hidden", "true");
    bg.innerHTML =
      '<div class="jrx-orb jrx-orb--one"></div>' +
      '<div class="jrx-orb jrx-orb--two"></div>' +
      '<div class="jrx-orb jrx-orb--three"></div>';
    document.body.insertBefore(bg, document.body.firstChild);
    if (prefersReducedMotion) return;

    if (!isMobile) {
      var tx = 0, ty = 0, cx = 0, cy = 0;
      window.addEventListener("mousemove", function (e) {
        tx = ((e.clientX / window.innerWidth) - 0.5) * 24;
        ty = ((e.clientY / window.innerHeight) - 0.5) * 18;
      }, { passive: true });
      (function tick() {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        document.documentElement.style.setProperty("--jrx-mx", cx.toFixed(2) + "px");
        document.documentElement.style.setProperty("--jrx-my", cy.toFixed(2) + "px");
        requestAnimationFrame(tick);
      })();
    }

    var canvas = document.createElement("canvas");
    canvas.id = "jrx-ripple-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.insertBefore(canvas, bg.nextSibling);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    var ambient = [];
    for (var i = 0; i < (isMobile ? 8 : 18); i++) {
      ambient.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.3 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.07 - Math.random() * 0.16,
        a: 0.12 + Math.random() * 0.18
      });
    }
    var ripples = [], sparks = [];
    document.addEventListener("pointerdown", function (e) {
      var x = e.clientX, y = e.clientY;
      ripples.push({ x: x, y: y, r: 4, maxR: isMobile ? 60 : 88, a: 0.38 });
      var cnt = isMobile ? 5 : 8;
      for (var j = 0; j < cnt; j++) {
        var ang = (Math.PI * 2 * j) / cnt + Math.random() * 0.4;
        var spd = 0.8 + Math.random() * 1.7;
        sparks.push({ x: x, y: y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 1.6 + Math.random() * 2, a: 0.6, olive: j % 2 === 0 });
      }
    }, { passive: true });

    (function render() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (var i = 0; i < ambient.length; i++) {
          var p = ambient[i];
          p.x += p.vx; p.y += p.vy;
          if (p.y < -10) { p.y = window.innerHeight + 10; p.x = Math.random() * window.innerWidth; }
          if (p.x < -10) p.x = window.innerWidth + 10;
          if (p.x > window.innerWidth + 10) p.x = -10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(96,107,69," + p.a + ")";
          ctx.fill();
        }
        for (var ri = ripples.length - 1; ri >= 0; ri--) {
          var rp = ripples[ri];
          rp.r += 2.6; rp.a *= 0.94;
          if (rp.a < 0.02 || rp.r >= rp.maxR) { ripples.splice(ri, 1); continue; }
          var g = ctx.createRadialGradient(rp.x, rp.y, rp.r * 0.2, rp.x, rp.y, rp.r);
          g.addColorStop(0, "rgba(245,240,230," + (rp.a * 0.45) + ")");
          g.addColorStop(0.75, "rgba(96,107,69," + (rp.a * 0.35) + ")");
          g.addColorStop(1, "rgba(96,107,69,0)");
          ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
          ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.strokeStyle = "rgba(96,107,69," + rp.a + ")"; ctx.lineWidth = 1.2; ctx.stroke();
        }
        for (var si = sparks.length - 1; si >= 0; si--) {
          var s = sparks[si];
          s.x += s.vx; s.y += s.vy; s.vx *= 0.96; s.vy *= 0.96; s.a *= 0.92;
          if (s.a < 0.02) { sparks.splice(si, 1); continue; }
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.olive ? "rgba(96,107,69," + s.a + ")" : "rgba(233,223,201," + s.a + ")";
          ctx.fill();
        }
      }
      requestAnimationFrame(render);
    })();
  }

  /* 3. HEADER, HERO, ABOUT & FOOTER (STRICTLY SCOPED — NEVER HIDES HEADER/FOOTER!) */
  function enhanceHeader() {
    var header = document.querySelector("app-header");
    if (!header || header.dataset.jrxEnhanced === "1") return;
    header.dataset.jrxEnhanced = "1";

    var path = window.location.pathname || "/";
    var isHome = path === "/" || path === "/home";
    var isCatalog = path.indexOf("/collections/") !== -1 || path.indexOf("/categories/") !== -1;

    header.innerHTML =
      '<div class="jrx-nav-bar">' +
      '  <a href="/home" class="jrx-brand" aria-label="JollyRx Home"><span class="jrx-brand-wordmark">JollyRx</span><span class="jrx-brand-tag">Masked Partner Network</span></a>' +
      '  <nav class="jrx-nav-links" id="jrx-nav-menu" aria-label="Primary Navigation">' +
      '    <a href="/home" class="jrx-nav-link ' + (isHome ? "is-active" : "") + '">Home</a>' +
      '    <a href="' + CONFIG.CATALOG_PATH + '" class="jrx-nav-link ' + (isCatalog ? "is-active" : "") + '">Masked Partner Catalog</a>' +
      '    <a href="/home#jrx-about" class="jrx-nav-link">About Masking</a>' +
      '    <a href="/search?q=NODE-" class="jrx-nav-link ' + (path.indexOf("/search") === 0 ? "is-active" : "") + '">Search Nodes</a>' +
      "  </nav>" +
      '  <div class="jrx-nav-actions">' +
      '    <button type="button" class="jrx-btn jrx-btn--primary" id="jrx-nav-rfq-btn" style="padding:9px 16px;font-size:0.8rem;">Request Quote <span class="jrx-btn-arrow" aria-hidden="true">&rarr;</span></button>' +
      '    <button type="button" class="jrx-mobile-toggle" id="jrx-mobile-toggle" aria-expanded="false" aria-controls="jrx-nav-menu" aria-label="Toggle navigation">&#9776;</button>' +
      "  </div>" +
      "</div>";

    var toggle = document.getElementById("jrx-mobile-toggle");
    var menu = document.getElementById("jrx-nav-menu");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    var navBtn = document.getElementById("jrx-nav-rfq-btn");
    if (navBtn) {
      navBtn.addEventListener("click", function () {
        openRfqModal(detectCurrentPageNodeId() || "NODE-BD-01");
      });
    }
  }

  function enhanceMainContent() {
    var main = document.getElementById("main-content") || document.querySelector("main") || document.body;

    // Guarantee header and footer wrapper sections are ALWAYS visible
    document.querySelectorAll("section,[data-zc-theme-section]").forEach(function (sec) {
      if (sec.querySelector("app-header,app-footer")) {
        sec.style.removeProperty("display");
      }
    });

    // Hide Aura demo skincare promo sections strictly inside main ONLY
    main.querySelectorAll("section,[data-zc-theme-section]").forEach(function (sec) {
      if (sec.querySelector("app-header,app-footer") || sec.closest("app-header,app-footer")) return;
      if (sec.id && sec.id.indexOf("jrx-") === 0) return;
      var txt = (sec.textContent || "").toLowerCase();
      if ((txt.indexOf("up to 30% off") !== -1 || txt.indexOf("radiant glow") !== -1 || txt.indexOf("skincare") !== -1) &&
          !sec.querySelector("div.product-card") && !sec.querySelector("[data-zc-product-detail-page]")) {
        sec.style.setProperty("display", "none", "important");
      }
    });

    var path = window.location.pathname || "/";
    var isHome = path === "/" || path === "/home";
    var isCatalog = path.indexOf("/collections/") !== -1 || path.indexOf("/categories/") !== -1;

    if (isHome && !document.getElementById("jrx-hero-section")) {
      main.querySelectorAll("section,[data-zc-theme-section]").forEach(function (sec) {
        if (sec.querySelector("app-header,app-footer") || sec.closest("app-header,app-footer")) return;
        if (!sec.querySelector("div.product-card") && !(sec.id && sec.id.indexOf("jrx-") === 0)) {
          sec.style.setProperty("display", "none", "important");
        }
      });

      var hero = document.createElement("section");
      hero.id = "jrx-hero-section";
      hero.className = "jrx-hero jrx-reveal is-visible";
      hero.innerHTML =
        "<div>" +
        '  <span class="jrx-eyebrow">Identity-Protected B2B Pharma Sourcing</span>' +
        "  <h1>" + CONFIG.HERO_TITLE + "</h1>" +
        '  <p class="jrx-hero-lead">Evaluate audited WHO-GMP and Schedule M contract-manufacturing capacity by anonymized Node ID, molecule, dosage form, and MOQ — while partner facility identities remain sealed inside JollyRx Vault until NDA execution.</p>' +
        '  <div class="jrx-hero-cta-row">' +
        '    <a href="' + CONFIG.CATALOG_PATH + '" class="jrx-btn jrx-btn--primary">Explore Masked Partner Catalog <span class="jrx-btn-arrow" aria-hidden="true">&rarr;</span></a>' +
        '    <a href="#jrx-about" class="jrx-btn jrx-btn--secondary">How Identity Masking Works</a>' +
        "  </div>" +
        "</div>" +
        '<aside class="jrx-hero-panel" aria-label="Sourcing Safeguards">' +
        '  <h2 class="jrx-hero-panel-title">B2B Compliance Protocol</h2>' +
        '  <ul class="jrx-spec-checklist">' +
        '    <li><span class="jrx-spec-dot"></span><span><strong>Zero Identity Exposure:</strong> Real plant names, factory addresses, and drug licenses never leave our private Creator vault.</span></li>' +
        '    <li><span class="jrx-spec-dot"></span><span><strong>Verified Regulatory Specs:</strong> Filter audited WHO-GMP and Schedule M nodes across tablets and sterile injectables.</span></li>' +
        '    <li><span class="jrx-spec-dot"></span><span><strong>Direct RFQ Workflow:</strong> Retail carts and pricing are disabled; every quote request logs directly against the partner Node ID.</span></li>' +
        "  </ul>" +
        "</aside>";
      main.insertBefore(hero, main.firstChild);

      var homeCat = document.createElement("section");
      homeCat.id = "jrx-home-catalog";
      homeCat.className = "jrx-home-catalog jrx-reveal is-visible";
      var cardsHtml = "";
      Object.keys(MASKED_SPECS).forEach(function (nid) {
        var sp = MASKED_SPECS[nid];
        cardsHtml +=
          '<article class="product-card" data-zc-theme-product-card="true">' +
          '  <div><a href="' + sp.slug + '" style="text-decoration:none;color:inherit;display:block;">' +
          buildNodeArtworkHtml(nid, sp, false) +
          '    <h3 style="font-size:1.3rem;margin:6px 0 4px;">' + nid + " | " + sp.molecule + " " + sp.dosageForm + "</h3>" +
          '    <p style="font-size:0.85rem;color:var(--jrx-brown-muted);margin:0;">Certification: ' + sp.certification + " &bull; MOQ: " + sp.moq + "</p>" +
          "  </a></div>" +
          '  <div class="jrx-card-rfq-wrap">' +
          '    <button type="button" class="jrx-btn jrx-btn--primary jrx-btn--full" data-jrx-rfq-btn="' + nid + '" aria-label="Request Quote for ' + nid + '">Request Quote (RFQ) <span class="jrx-btn-arrow" aria-hidden="true">&rarr;</span></button>' +
          "  </div>" +
          "</article>";
      });
      homeCat.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px;">' +
        '  <div><span class="jrx-eyebrow" style="margin-bottom:10px;">Active Production Capacity</span><h2 style="font-size:clamp(1.8rem,3vw,2.4rem);margin:0;">Masked Partner Catalog</h2></div>' +
        '  <a href="' + CONFIG.CATALOG_PATH + '" class="jrx-btn jrx-btn--secondary">View Full Catalog <span class="jrx-btn-arrow" aria-hidden="true">&rarr;</span></a>' +
        "</div>" +
        '<div class="jrx-catalog-grid">' + cardsHtml + "</div>";
      hero.insertAdjacentElement("afterend", homeCat);

      homeCat.querySelectorAll("[data-jrx-rfq-btn]").forEach(function (btn) {
        btn.addEventListener("click", function () { openRfqModal(btn.getAttribute("data-jrx-rfq-btn")); });
      });

      var about = document.createElement("section");
      about.id = "jrx-about";
      about.className = "jrx-about-band jrx-reveal";
      about.innerHTML =
        '<span class="jrx-eyebrow">About JollyRx</span>' +
        '<h2 style="font-size:clamp(1.75rem,3vw,2.4rem);margin:0 0 10px;">Two-Tier Identity-Protected Sourcing Architecture</h2>' +
        '<p style="max-width:66ch;color:var(--jrx-brown-muted);margin:0;">Every facility in the JollyRx network is vetted privately before its anonymized technical profile is published to buyers. Only technical manufacturing specifications cross the boundary into our public catalog.</p>' +
        '<div class="jrx-about-grid">' +
        '  <article class="jrx-about-card"><div class="jrx-about-num">01</div><h3>Private Plant Vault</h3><p>Factory names, site addresses, and regulatory license numbers remain strictly isolated in Zoho Creator under role-gated access.</p></article>' +
        '  <article class="jrx-about-card"><div class="jrx-about-num">02</div><h3>Allowlisted Masked Sync</h3><p>Automated OAuth sync publishes only Node ID, molecule, dosage form, certification, and MOQ — verified at zero confidential leakage.</p></article>' +
        '  <article class="jrx-about-card"><div class="jrx-about-num">03</div><h3>Traceable RFQ Routing</h3><p>Qualified buyer inquiries submit directly into JollyRx Vault, linking to the partner Node ID for NDA-gated quotation and COA release.</p></article>' +
        "</div>";
      main.appendChild(about);

      if (window.location.hash === "#jrx-about") {
        setTimeout(function () { about.scrollIntoView({ behavior: "smooth" }); }, 150);
      }
    }

    if (isCatalog && !document.getElementById("jrx-catalog-banner")) {
      var catBanner = document.createElement("section");
      catBanner.id = "jrx-catalog-banner";
      catBanner.className = "jrx-hero jrx-hero--compact jrx-reveal is-visible";
      catBanner.innerHTML =
        "<div>" +
        '  <span class="jrx-eyebrow">Verified B2B Contract Manufacturing</span>' +
        '  <h1 style="margin-bottom:10px !important;">Masked Partner Catalog</h1>' +
        '  <p class="jrx-hero-lead" style="margin-bottom:0;">Browse active anonymized production nodes below. Pricing and retail checkout are disabled — select any node to submit a confidential Request for Quotation (RFQ).</p>' +
        "</div>";
      main.insertBefore(catBanner, main.firstChild);
    }
  }

  function enhanceFooter() {
    var footer = document.querySelector("app-footer");
    if (!footer || footer.dataset.jrxEnhanced === "1") return;
    footer.dataset.jrxEnhanced = "1";
    footer.innerHTML =
      '<div class="jrx-footer-inner">' +
      '  <div><p class="jrx-footer-brand">JollyRx</p><p class="jrx-footer-text">Identity-protected B2B pharmaceutical contract manufacturing catalog. All plant identities, factory addresses, and drug licenses are strictly vaulted until buyer qualification and NDA execution.</p></div>' +
      '  <div><p class="jrx-footer-heading">Navigation</p><ul class="jrx-footer-links">' +
      '    <li><a href="/home">Home</a></li>' +
      '    <li><a href="' + CONFIG.CATALOG_PATH + '">Masked Partner Catalog</a></li>' +
      '    <li><a href="/home#jrx-about">About Identity Masking</a></li>' +
      '    <li><a href="/search?q=NODE-">Search Partner Nodes</a></li>' +
      "  </ul></div>" +
      '  <div><p class="jrx-footer-heading">Compliance Standards</p><ul class="jrx-footer-links">' +
      "    <li><span>WHO-GMP Audited Nodes</span></li>" +
      "    <li><span>Schedule M Sterile Facilities</span></li>" +
      "    <li><span>Direct Vault RFQ Routing</span></li>" +
      "  </ul></div>" +
      "</div>" +
      '<div class="jrx-footer-bottom"><span>&copy; 2026 JollyRx B2B Pharma Sourcing Prototype</span><span>Masked Catalog &bull; Zero Retail Pricing &bull; NDA-Gated Partner Identities</span></div>';
  }

  /* 4. NODE DETECTION & ARTWORK */
  function extractNodeIdFromText(text) {
    if (!text) return "";
    var m = String(text).match(CONFIG.NODE_REGEX);
    return m ? m[1].toUpperCase() : "";
  }

  function detectCurrentPageNodeId() {
    var pj = window.product_data;
    if (!pj) {
      var s = document.querySelector('script[type="application/json"][data-zc-product-json]');
      if (s) { try { pj = JSON.parse(s.textContent || "{}"); } catch (_) {} }
    }
    if (pj) {
      var sku = pj.variants && pj.variants[0] && pj.variants[0].sku;
      var id = extractNodeIdFromText(sku) || extractNodeIdFromText(pj.name);
      if (id) return id;
    }
    var h1 = document.querySelector("[data-zc-product-detail-page] h1, main h1");
    return (h1 && extractNodeIdFromText(h1.textContent)) || extractNodeIdFromText(window.location.pathname);
  }

  function getMaskedSpecs(nodeId, fallbackText) {
    var id = (nodeId || "").toUpperCase();
    if (MASKED_SPECS[id]) return MASKED_SPECS[id];
    var t = String(fallbackText || "");
    var d = t.match(/\b(Tablets|Injectables|Capsules|Syrups)\b/i);
    var c = t.match(/(WHO-GMP(?:\s*,\s*Schedule M|\s*\+\s*Schedule M)?|Schedule M)/i);
    var q = t.match(/MOQ:\s*([0-9,]+\s*(?:units|vials))/i);
    return {
      molecule: (t.split("|")[1] || "Verified Formulation").trim(),
      dosageForm: d ? d[1] : "Contract Mfg",
      certification: c ? c[1] : "GMP Audited",
      moq: q ? q[1] : "On Request"
    };
  }

  function buildNodeArtworkHtml(nodeId, specs, isPdp) {
    return (
      '<div class="jrx-node-visual ' + (isPdp ? "jrx-node-visual--pdp" : "") + '">' +
      '  <span class="jrx-node-badge">' + nodeId + "</span>" +
      '  <div><div class="jrx-node-visual-molecule">' + specs.molecule + "</div>" +
      '  <div class="jrx-node-pills">' +
      '    <span class="jrx-spec-pill">' + specs.dosageForm + "</span>" +
      '    <span class="jrx-spec-pill">' + specs.certification + "</span>" +
      '    <span class="jrx-spec-pill">MOQ: ' + specs.moq + "</span>" +
      "  </div></div></div>"
    );
  }

  /* 5. MUTATION OBSERVER: HIDE RETAIL UI & INJECT RFQ BUTTONS */
  function scrubAndInject() {
    var hideSel = "[data-zs-selling-price],[data-zc-theme-current-price],[data-zc-theme-compare-price],[data-zc-quantity],quantity-counter,add-to-cart,button[data-zc-add-to-cart],a[href='/cart'],[aria-label='My Cart'],button[data-zc-theme-quick-view-button],.qv-trigger-wrapper,#headerAnnouncementBar";
    document.querySelectorAll(hideSel).forEach(function (el) {
      el.style.setProperty("display", "none", "important");
      el.setAttribute("aria-hidden", "true");
    });

    document.querySelectorAll("div.product-card[data-zc-theme-product-card],[data-zc-product]").forEach(function (card) {
      if (card.matches("[data-zc-product]") && card.querySelector("div.product-card[data-zc-theme-product-card]")) return;
      var txt = card.textContent || "";
      var lnk = card.querySelector('a[href*="/products/"]');
      var nodeId = extractNodeIdFromText(txt) || extractNodeIdFromText(lnk ? lnk.getAttribute("href") : "");
      if (!nodeId) return;
      var specs = getMaskedSpecs(nodeId, txt);

      if (!card.querySelector(".jrx-node-visual")) {
        var wrap = card.querySelector(".product-image,.image-container,[data-zc-theme-product-image],picture") || (card.querySelector("img") && card.querySelector("img").parentElement);
        if (wrap) {
          var img = wrap.querySelector("img");
          var src = img ? (img.getAttribute("src") || "") : "";
          if (!img || !src || src.indexOf("no-image") !== -1 || src.indexOf("placeholder") !== -1 || src.indexOf("default") !== -1 || img.naturalWidth === 0 || wrap.querySelector("svg")) {
            wrap.innerHTML = buildNodeArtworkHtml(nodeId, specs, false);
          }
        }
      }

      if (!card.querySelector("[data-jrx-rfq-btn]")) {
        var rw = document.createElement("div");
        rw.className = "jrx-card-rfq-wrap";
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "jrx-btn jrx-btn--primary jrx-btn--full";
        btn.setAttribute("data-jrx-rfq-btn", nodeId);
        btn.setAttribute("aria-label", "Request Quote for " + nodeId);
        btn.innerHTML = 'Request Quote (RFQ) <span class="jrx-btn-arrow" aria-hidden="true">&rarr;</span>';
        btn.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          openRfqModal(nodeId);
        });
        rw.appendChild(btn);
        card.appendChild(rw);
      }
    });

    var pdp = document.querySelector("[data-zc-product-detail-page]");
    if (pdp) {
      var pdpNode = detectCurrentPageNodeId();
      if (pdpNode) {
        var pdpSpecs = getMaskedSpecs(pdpNode, pdp.textContent);
        var media = pdp.querySelector("product-images");
        if (media && !media.querySelector(".jrx-node-visual")) {
          var pImg = media.querySelector("img");
          var pSrc = pImg ? (pImg.getAttribute("src") || "") : "";
          if (!pImg || !pSrc || pSrc.indexOf("no-image") !== -1 || pSrc.indexOf("placeholder") !== -1 || media.querySelector("svg")) {
            media.innerHTML = buildNodeArtworkHtml(pdpNode, pdpSpecs, true);
          }
        }
        if (!pdp.querySelector(".jrx-pdp-rfq-box")) {
          var box = document.createElement("div");
          box.className = "jrx-pdp-rfq-box";
          box.innerHTML =
            '<p class="jrx-pdp-rfq-note"><strong>Identity-Protected Partner Node (' + pdpNode + '):</strong> Retail pricing and direct checkout are disabled. Submit an RFQ to receive verified batch pricing, COA, and regulatory dossier under NDA.</p>' +
            '<button type="button" class="jrx-btn jrx-btn--primary jrx-btn--full" data-jrx-rfq-btn="' + pdpNode + '">Request Quote (RFQ) for ' + pdpNode + ' <span class="jrx-btn-arrow" aria-hidden="true">&rarr;</span></button>';
          var anchor = pdp.querySelector("[data-zc-quantity]") || pdp.querySelector("custom-fields") || pdp.querySelector("h1");
          if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling);
          else pdp.appendChild(box);
          box.querySelector("[data-jrx-rfq-btn]").addEventListener("click", function () { openRfqModal(pdpNode); });
        }
      }
    }
  }

  /* 6. ACCESSIBLE RFQ MODAL */
  function ensureModal() {
    if (document.getElementById("jrx-rfq-backdrop")) return;
    var bd = document.createElement("div");
    bd.id = "jrx-rfq-backdrop";
    bd.setAttribute("role", "dialog");
    bd.setAttribute("aria-modal", "true");
    bd.setAttribute("aria-labelledby", "jrx-modal-heading");
    bd.innerHTML =
      '<div class="jrx-modal">' +
      '  <div class="jrx-modal-header"><div><h2 class="jrx-modal-title" id="jrx-modal-heading">Request Partner Quotation</h2><p class="jrx-modal-subtitle">Your inquiry routes directly into JollyRx Vault mapped to this anonymized Node ID.</p></div><button type="button" class="jrx-modal-close" id="jrx-modal-close" aria-label="Close Request Quote dialog">&times;</button></div>' +
      '  <div class="jrx-modal-node-banner"><div><div class="jrx-modal-node-label">Masked Partner Node</div><div class="jrx-modal-node-value" id="jrx-modal-node-summary">NODE-BD-01</div></div><span class="jrx-spec-pill" id="jrx-modal-node-moq">MOQ: 500,000 units</span></div>' +
      '  <form id="jrx-rfq-form" novalidate><div class="jrx-form-grid">' +
      '    <div class="jrx-field"><label for="jrx-input-node">Node ID (Read-Only)</label><input type="text" id="jrx-input-node" name="Node_ID_Code" readonly aria-readonly="true" /></div>' +
      '    <div class="jrx-field" id="jrx-field-name"><label for="jrx-input-name">Buyer Name *</label><input type="text" id="jrx-input-name" name="Buyer_Name" required placeholder="e.g. Dr. Ananya Mehta, Meridian Pharma" autocomplete="name" /><div class="jrx-field-error">Please enter your full name or company contact name.</div></div>' +
      '    <div class="jrx-field" id="jrx-field-email"><label for="jrx-input-email">Work Email *</label><input type="email" id="jrx-input-email" name="Email" required placeholder="procurement@company.com" autocomplete="email" /><div class="jrx-field-error">Please enter a valid business email address.</div></div>' +
      '    <div class="jrx-field" id="jrx-field-qty"><label for="jrx-input-qty">Target Quantity *</label><input type="number" id="jrx-input-qty" name="Target_Quantity" required min="1" step="1" placeholder="e.g. 500000" /><div class="jrx-field-error">Please enter a valid target quantity greater than 0.</div></div>' +
      '    <button type="submit" class="jrx-btn jrx-btn--primary jrx-btn--full" id="jrx-rfq-submit">Proceed to Secure Vault Submission <span class="jrx-btn-arrow" aria-hidden="true">&rarr;</span></button>' +
      "  </div></form>" +
      '  <div class="jrx-modal-status" id="jrx-modal-status" role="status" aria-live="polite"></div>' +
      '  <div class="jrx-iframe-shell" id="jrx-iframe-shell" style="display:none;"><iframe id="jrx-creator-iframe" title="JollyRx Vault RFQ Submission Form" loading="lazy"></iframe></div>' +
      "</div>";
    document.body.appendChild(bd);

    document.getElementById("jrx-modal-close").addEventListener("click", closeRfqModal);
    bd.addEventListener("click", function (e) { if (e.target === bd) closeRfqModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && bd.classList.contains("is-open")) closeRfqModal(); });
    document.getElementById("jrx-rfq-form").addEventListener("submit", function (e) { e.preventDefault(); handleRfqSubmit(); });
  }

  function setStatus(type, html) {
    var box = document.getElementById("jrx-modal-status");
    if (!box) return;
    box.className = "jrx-modal-status" + (type ? " is-" + type : "");
    box.innerHTML = html || "";
  }

  function handleRfqSubmit() {
    ["jrx-field-name", "jrx-field-email", "jrx-field-qty"].forEach(function (id) {
      document.getElementById(id).classList.remove("has-error");
    });
    var nameVal = (document.getElementById("jrx-input-name").value || "").trim();
    var emailVal = (document.getElementById("jrx-input-email").value || "").trim();
    var qtyRaw = document.getElementById("jrx-input-qty").value;
    var qtyVal = Number(qtyRaw);
    var ok = true;
    if (!nameVal || nameVal.length < 2) { document.getElementById("jrx-field-name").classList.add("has-error"); ok = false; }
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) { document.getElementById("jrx-field-email").classList.add("has-error"); ok = false; }
    if (!qtyRaw || isNaN(qtyVal) || qtyVal <= 0) { document.getElementById("jrx-field-qty").classList.add("has-error"); ok = false; }
    if (!ok) {
      setStatus("error", "Please correct the highlighted fields above before submitting your RFQ.");
      return;
    }

    var nodeId = document.getElementById("jrx-input-node").value.trim();
    var params = new URLSearchParams();
    params.set("Node_ID_Code", nodeId);
    params.set("Buyer_Name", nameVal);
    params.set("Email", emailVal);
    params.set("Target_Quantity", String(Math.floor(qtyVal)));
    var url = CONFIG.CREATOR_RFQ_EMBED_URL + "?" + params.toString();

    pulseProgressBar(true);
    setStatus("loading", '<span class="jrx-spinner" aria-hidden="true"></span><span>Connecting securely to JollyRx Vault for <strong>' + nodeId + "</strong>...</span>");

    var shell = document.getElementById("jrx-iframe-shell");
    var iframe = document.getElementById("jrx-creator-iframe");
    document.getElementById("jrx-rfq-form").style.display = "none";
    shell.style.display = "block";
    iframe.onload = function () {
      pulseProgressBar(false);
      setStatus("success", "Validated RFQ prefilled for <strong>" + nodeId + "</strong>. Review and click <strong>Submit</strong> below to log directly into JollyRx Vault.");
    };
    iframe.onerror = function () {
      pulseProgressBar(false);
      setStatus("error", 'Unable to load embedded vault form. <a href="' + url + '" target="_blank" rel="noopener">Open in new tab</a>.');
    };
    iframe.src = url;
  }

  function openRfqModal(nodeId) {
    ensureModal();
    lastFocusedEl = document.activeElement;
    var nid = (nodeId || "NODE-BD-01").toUpperCase();
    var sp = getMaskedSpecs(nid);
    document.getElementById("jrx-modal-node-summary").textContent = nid + " — " + sp.molecule + " (" + sp.dosageForm + ")";
    document.getElementById("jrx-modal-node-moq").textContent = "MOQ: " + sp.moq;
    var form = document.getElementById("jrx-rfq-form");
    form.reset();
    document.getElementById("jrx-input-node").value = nid;
    form.style.display = "block";
    document.getElementById("jrx-iframe-shell").style.display = "none";
    document.getElementById("jrx-creator-iframe").src = "about:blank";
    ["jrx-field-name", "jrx-field-email", "jrx-field-qty"].forEach(function (id) {
      document.getElementById(id).classList.remove("has-error");
    });
    setStatus("", "");
    document.getElementById("jrx-rfq-backdrop").classList.add("is-open");
    document.body.style.overflow = "hidden";
    setTimeout(function () { document.getElementById("jrx-input-name").focus(); }, 50);
  }

  function closeRfqModal() {
    var bd = document.getElementById("jrx-rfq-backdrop");
    if (!bd) return;
    bd.classList.remove("is-open");
    document.body.style.overflow = "";
    document.getElementById("jrx-creator-iframe").src = "about:blank";
    if (lastFocusedEl && lastFocusedEl.focus) lastFocusedEl.focus();
  }

  /* 7. SCROLL REVEALS & BOOT */
  function initScrollReveals() {
    var els = document.querySelectorAll(".jrx-reveal:not(.is-visible)");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  function boot() {
    initProgressBar();
    initAmbientBackground();
    enhanceHeader();
    enhanceMainContent();
    enhanceFooter();
    scrubAndInject();
    initScrollReveals();
    initPageTransitions();

    var timer = null;
    new MutationObserver(function () {
      if (timer) clearTimeout(timer);
      timer = setTimeout(scrubAndInject, 80);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
