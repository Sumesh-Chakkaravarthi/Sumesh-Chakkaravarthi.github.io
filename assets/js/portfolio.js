/* ==========================================================================
   Sumesh Chakkaravarthi — Portfolio Interactive Engine
   7 Live Reference Palettes • Project Filtering • Case-Study Modal • Motion
   ========================================================================== */

(function () {
  "use strict";

  const PALETTES = [
    {
      id: "visionary",
      name: "Visionary",
      ref: "#DBF2FC · #072D59 · #FD6E88",
      swatches: ["#DBF2FC", "#072D59", "#FD6E88"],
      heroArt: "assets/img/hd/hero-visionary.jpg",
      heroPos: "64% 48%",
    },
    {
      id: "onyx",
      name: "Onyx Electric",
      ref: "#01010D · #6331FB · #88F9C0",
      swatches: ["#01010D", "#6331FB", "#88F9C0"],
      heroArt: "assets/img/hd/hero-onyx-vigilrt.jpg",
      heroPos: "68% 50%",
    },
    {
      id: "graphite",
      name: "Graphite Mist",
      ref: "#222526 · #CCDCEF · #FF6574",
      swatches: ["#222526", "#CCDCEF", "#FF6574"],
      heroArt: "assets/img/hd/project-falsifysql.jpg",
      heroPos: "62% 50%",
    },
    {
      id: "oat",
      name: "Oat Coffee",
      ref: "#E9E5D6 · #2589D8 · #FF783D",
      swatches: ["#E9E5D6", "#2589D8", "#FF783D"],
      heroArt: "assets/img/hd/project-capstone.jpg",
      heroPos: "66% 52%",
    },
    {
      id: "butter",
      name: "Butter Coral",
      ref: "#F5E8CC · #F34E3D · #55263D",
      swatches: ["#F5E8CC", "#F34E3D", "#55263D"],
      heroArt: "assets/img/hd/project-university.jpg",
      heroPos: "66% 48%",
    },
    {
      id: "mandarin",
      name: "Mandarin Forest",
      ref: "#FD550A · #015D47 · #E0F354",
      swatches: ["#015D47", "#FD550A", "#E0F354"],
      heroArt: "assets/img/hd/project-streampulse.jpg",
      heroPos: "58% 48%",
    },
    {
      id: "glacier",
      name: "Glacier Lemon",
      ref: "#62A7EA · #0C1B48 · #F2EA1E",
      swatches: ["#62A7EA", "#0C1B48", "#F2EA1E"],
      heroArt: "assets/img/hd/project-taxi.jpg",
      heroPos: "62% 48%",
    },
  ];

  const PROJECT_DATA = {
    capstone: {
      kicker: "01 // Flagship Capstone · Northeastern University",
      title: "SGC Growth Intelligence: Strategic Partner & Vendor Dashboard",
      metrics: "5,000+ Records · 200+ Accounts · 40% Effort ↓ · 3 Phases",
      image: "assets/img/hd/project-capstone.jpg",
      description:
        "End-to-end analytics intelligence platform unifying partner and vendor ecosystems across PostgreSQL, BI dashboards, and predictive ML vendor scoring. Engineered for executive strategy and spatial market discovery.",
      tags: ["PostgreSQL", "Python", "Tableau", "Power BI", "ETL", "Applied ML"],
      github: "",
      phases: [
        {
          title: "Phase 1 · Data Engineering",
          body: "Architected PostgreSQL schema, automated ETL migrations across 5,000+ records, and deployed fuzzy deduplication workflows.",
        },
        {
          title: "Phase 2 · Business Intelligence",
          body: "Delivered dynamic Tableau & Power BI geospatial heat maps, sector breakdowns, and spatial vendor clustering for 200+ accounts.",
        },
        {
          title: "Phase 3 · ML Bridge",
          body: "Integrated applied ML predictive vendor scoring and automated pipeline KPI tracking, cutting manual reporting effort by 40%.",
        },
      ],
    },
    falsifysql: {
      kicker: "02 // Dec 2026 · Neurosymbolic SQL Verification & RLVR",
      title: "FalsifySQL",
      metrics: "100.0% BTR (vs. 0.0% raw) · 0.0% FSR (vs. 93.1%) · 8.59 ms P50 / 91.77 ms P95",
      image: "assets/img/hd/project-falsifysql.jpg",
      description:
        "5-Layer neurosymbolic MCP verification gateway (stdio + Streamable HTTP) using sqlglot[c] AST security and grain-FD profiling to intercept 1:N fan-out joins, snapshot-sum overcounts, and partial-period bias. Integrates ruptures PELT changepoints, MAPIE conformal CQR/ACI intervals, DoWhy/EconML AIPW causal refutation, and 4-bit QLoRA GRPO repair (Qwen3-8B + vLLM + XGrammar EBNF) verified via Counterexample Micro-DB on 260 tasks.",
      tags: ["Python", "sqlglot[c]", "DoWhy / EconML", "MAPIE / PELT", "QLoRA GRPO", "vLLM", "XGrammar", "FastMCP", "PGVector", "Kubernetes"],
      github: "https://github.com/Sumesh-Chakkaravarthi/falsifysql",
    },
    vigilrt: {
      kicker: "03 // Dec 2026 · White-Box vLLM Runtime Control Plane",
      title: "VigilRT",
      metrics: "1.000 AUROC (vs. 0.068) · 16,000× Mem ↓ · 12.71 GB VRAM @ 32K FP8 · 18/18 CI",
      image: "assets/img/hd/hero-onyx-vigilrt.jpg",
      description:
        "Zero-fork vllm.general_plugins/endpoint_plugins runtime extracting boundary residual states without host-device sync and scoring paged K-cache blocks (4:1 GQA), cutting 16K attention RAM from 64 GB to 4.0 MB. Trains 3 FP32 bottleneck MLP probes (1.57M params) + diagonal Fisher LDA for 32K FP8 Qwen3-8B (0.03 FAR at α = 0.05), CUDA-graph-safe SLERP steering (max norm drift 9.54 × 10⁻⁷), attention context surgery, OpenTelemetry tracing, and an MCP v2 interlock proxy.",
      tags: ["Python", "PyTorch", "vLLM Plugins", "CUDA Graphs", "Fisher LDA", "Conformal E-Processes", "SLERP", "OpenTelemetry", "FastAPI"],
      github: "https://github.com/Sumesh-Chakkaravarthi/vigilrt",
    },
    streampulse: {
      kicker: "04 // Nov 2026 · Industrial IIoT Telemetry & PINN Anomaly Engine",
      title: "StreamPulse AI",
      metrics: "5,240 pkts/s · 2.1 ms P50 / 14.2 ms P99 · 0.00% Packet Loss · 45-Day RUL",
      image: "assets/img/hd/project-streampulse.jpg",
      description:
        "Distributed IIoT telemetry (Redpanda Kafka, 18 FastAPI endpoints, WebSockets, SQLite edge buffering) enforcing Nernstian (54–62 mV/pH) and Cottrell PINN guardrails alongside Isolation Forest detectors. Pairs TreeSHAP with an LLM CoT diagnostic agent querying ASTM D1293-18 / EPA 180.1 / ISO 17025 SOPs, exposed via Prometheus /metrics and validated under Locust load testing.",
      tags: ["Python", "FastAPI", "Redpanda (Kafka)", "PINNs", "TreeSHAP", "CoT Agents", "TimescaleDB", "Prometheus", "Locust"],
      github: "https://github.com/Sumesh-Chakkaravarthi/StreamPulse-AI",
    },
    taxi: {
      kicker: "05 // Large-Scale Predictive Modeling",
      title: "Multi-City Taxi Fare Prediction",
      metrics: "4M+ Trips · 5 US Cities · R² = 0.996",
      image: "assets/img/hd/project-taxi.jpg",
      description:
        "Scalable machine learning fare prediction system spanning 5 major US cities (NYC, DC, SF, Chicago, and Austin) analyzing over 4M+ trips. Engineered leak-free temporal and geospatial features to model nonlinear surge pricing logic using Gradient Boosting, XGBoost, and Random Forest.",
      tags: ["Python", "XGBoost", "Gradient Boosting", "Scikit-Learn", "Geospatial"],
      github: "",
    },
    university: {
      kicker: "06 // Conversational AI & Cloud Data Systems",
      title: "University Explorer AI Chatbot",
      metrics: "7,000+ Institutions · PostgreSQL + OpenShift",
      image: "assets/img/hd/project-university.jpg",
      description:
        "Scalable AI chatbot guiding prospective students across 7,000+ institutions powered by LangChain and a PostgreSQL backend migrated securely to Red Hat OpenShift. Integrated IPEDS datasets with production REST APIs for fast structured querying and grounded retrieval.",
      tags: ["Python", "PostgreSQL", "LangChain", "REST APIs", "Red Hat OpenShift"],
      github: "",
    },
    disparity: {
      kicker: "07 // Statistical Inference & Civic Data",
      title: "Traffic Stop Disparity Analysis",
      metrics: "Stanford Open Policing · t-tests & Regression",
      image: "assets/img/hd/project-disparity.jpg",
      description:
        "Investigated racial and age-based disparities in traffic enforcement using the Stanford Open Policing dataset. Applied rigorous hypothesis testing (t-tests), linear regression modeling, and ggplot2 publication visuals to surface statistically significant patterns.",
      tags: ["R", "ggplot2", "Hypothesis Testing", "Regression"],
      github: "",
    },
    timeseries: {
      kicker: "08 // Healthcare Demand Forecasting",
      title: "Time Series Forecasting",
      metrics: "National Medicare Data · ARIMA & ETS",
      image: "assets/img/hd/project-timeseries.jpg",
      description:
        "Built and benchmarked ARIMA and exponential smoothing models predicting national prescription demand from Medicare datasets. Paired quantitative residual diagnostics with interactive Tableau dashboards highlighting seasonal trends and demand spikes.",
      tags: ["Python", "ARIMA", "Exponential Smoothing", "Tableau", "Pandas"],
      github: "",
    },
    fraud: {
      kicker: "09 // Anomaly Detection & Financial Risk",
      title: "Payment Fraud Detection",
      metrics: "92% Accuracy · GridSearchCV Random Forest",
      image: "assets/img/hd/project-fraud.jpg",
      description:
        "End-to-end fraud detection pipeline achieving 92% accuracy via thorough preprocessing, feature engineering, and GridSearchCV-tuned Random Forest classifiers. Built stakeholder-ready Tableau dashboards translating probability triggers into clear risk explanations.",
      tags: ["Python", "Random Forest", "Scikit-Learn", "GridSearchCV", "Tableau"],
      github: "",
    },
    arvr: {
      kicker: "10 // Spatial Computing & Voice AI",
      title: "Smart Education AR/VR",
      metrics: "+30% Engagement · Custom Voice AI (JESSIE)",
      image: "assets/img/hd/project-arvr.jpg",
      description:
        "Immersive AR/VR learning environment designed for remedial education with a custom Python voice assistant (JESSIE). Integrated real-time data visualization and interaction telemetry to personalize pacing, lifting learner engagement by 30%.",
      tags: ["Unity", "Unreal Engine", "Python", "AR/VR", "Voice Assistant"],
      github: "",
    },
  };

  const root = document.documentElement;
  const heroArtEl = document.getElementById("hero-art-img");
  const triggerSwatch = document.getElementById("trigger-swatch");
  const studioTrigger = document.getElementById("studio-trigger");
  const studioPopover = document.getElementById("studio-popover");
  const paletteList = document.getElementById("palette-list");
  const toastEl = document.getElementById("toast");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     Toast Feedback
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* --------------------------------------------------------------------------
     Palette Studio — 7 Live Reference Themes with Native HD Hero Crossfade
     -------------------------------------------------------------------------- */
  function renderPaletteOptions(activeId) {
    if (!paletteList) return;
    paletteList.innerHTML = PALETTES.map(
      (p) => `
      <button type="button" class="palette-option ${p.id === activeId ? "active" : ""}" data-palette="${p.id}" role="menuitemradio" aria-checked="${p.id === activeId}">
        <div class="palette-option-info">
          <strong>${p.name}</strong>
          <span>${p.ref}</span>
        </div>
        <div class="palette-swatches" aria-hidden="true">
          ${p.swatches.map((hex) => `<i style="background:${hex}"></i>`).join("")}
        </div>
      </button>
    `
    ).join("");

    paletteList.querySelectorAll(".palette-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyPalette(btn.dataset.palette, true);
      });
    });
  }

  function applyPalette(id, announce) {
    const palette = PALETTES.find((p) => p.id === id) || PALETTES[0];
    root.setAttribute("data-theme", palette.id);
    try {
      localStorage.setItem("sc-portfolio-palette", palette.id);
    } catch (_) {
      /* ignore storage restrictions */
    }

    if (triggerSwatch) {
      triggerSwatch.innerHTML = palette.swatches
        .map((hex) => `<span style="background:${hex}"></span>`)
        .join("");
    }

    // Smooth native HD hero swap (no CSS hue hack)
    if (heroArtEl) {
      const nextSrc = palette.heroArt;
      const currentAttr = heroArtEl.getAttribute("src");
      if (currentAttr !== nextSrc) {
        const preloader = new Image();
        preloader.onload = () => {
          heroArtEl.classList.add("is-fading");
          setTimeout(() => {
            heroArtEl.src = nextSrc;
            heroArtEl.style.objectPosition = palette.heroPos;
            heroArtEl.classList.remove("is-fading");
          }, 220);
        };
        preloader.src = nextSrc;
      } else {
        heroArtEl.style.objectPosition = palette.heroPos;
      }
    }

    renderPaletteOptions(palette.id);

    if (announce) {
      showToast(`Palette switched · ${palette.name}`);
      closeStudio();
    }
  }

  function closeStudio() {
    studioPopover?.classList.remove("open");
    studioTrigger?.setAttribute("aria-expanded", "false");
  }

  function toggleStudio() {
    const isOpen = studioPopover?.classList.toggle("open");
    studioTrigger?.setAttribute("aria-expanded", String(Boolean(isOpen)));
  }

  studioTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleStudio();
  });

  document.addEventListener("click", (e) => {
    if (
      studioPopover?.classList.contains("open") &&
      !studioPopover.contains(e.target) &&
      !studioTrigger?.contains(e.target)
    ) {
      closeStudio();
    }
  });

  // Load persisted palette or default to Visionary (IMG_1746)
  let initialPalette = "visionary";
  try {
    const saved = localStorage.getItem("sc-portfolio-palette");
    if (saved && PALETTES.some((p) => p.id === saved)) {
      initialPalette = saved;
    }
  } catch (_) {}
  applyPalette(initialPalette, false);

  /* --------------------------------------------------------------------------
     Mobile Drawer Navigation
     -------------------------------------------------------------------------- */
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileCloseBtn = document.getElementById("mobile-drawer-close");

  function setDrawerOpen(open) {
    mobileDrawer?.classList.toggle("open", open);
    mobileDrawer?.setAttribute("aria-hidden", String(!open));
    mobileBtn?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  mobileBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.contains("open");
    setDrawerOpen(!isOpen);
  });

  mobileCloseBtn?.addEventListener("click", () => setDrawerOpen(false));

  mobileDrawer?.querySelectorAll("a, button[data-open-cmdk]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  /* --------------------------------------------------------------------------
     Scroll Rail + Active Nav Spy + Sticky Nav Shadow
     -------------------------------------------------------------------------- */
  const siteNav = document.querySelector(".site-nav");
  const scrollRail = document.getElementById("scroll-rail");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sectionIds = ["home", "about", "skills", "architecture", "projects", "experience", "certifications", "resume"];

  function updateScrollState() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollRail && docHeight > 0) {
      scrollRail.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / docHeight))})`;
    }
    siteNav?.classList.toggle("scrolled", scrollTop > 40);

    let current = "home";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.36) {
          current = id;
        }
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  /* --------------------------------------------------------------------------
     Subtle Hero Artwork Parallax (Pointer)
     -------------------------------------------------------------------------- */
  const heroSection = document.getElementById("home");
  if (!reducedMotion && heroSection && heroArtEl && window.matchMedia("(pointer: fine)").matches) {
    heroSection.addEventListener(
      "pointermove",
      (e) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroArtEl.style.transform = `scale(1.05) translate(${(-nx * 18).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px)`;
      },
      { passive: true }
    );
    heroSection.addEventListener("pointerleave", () => {
      heroArtEl.style.transform = "scale(1.03)";
    });
  }

  /* --------------------------------------------------------------------------
     Project Category Filtering + Arsenal Cross-Filtering
     -------------------------------------------------------------------------- */
  const filterPills = document.querySelectorAll(".filter-pill");
  const arsenalCards = document.querySelectorAll(".arsenal-card");
  const projectTiles = document.querySelectorAll(".project-tile");
  const filterCountEl = document.getElementById("filter-count");

  function applyProjectFilter(category, scrollIntoView = false) {
    let shown = 0;
    projectTiles.forEach((tile) => {
      const cats = (tile.dataset.category || "").split(",").map((s) => s.trim());
      const matches = category === "all" || cats.includes(category);
      tile.classList.toggle("is-hidden", !matches);
      if (matches) shown += 1;
    });

    filterPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === category);
    });

    arsenalCards.forEach((card) => {
      card.classList.toggle("active", category !== "all" && card.dataset.filter === category);
    });

    if (filterCountEl) {
      filterCountEl.textContent =
        category === "all"
          ? `Showing all ${shown} projects`
          : `Showing ${shown} of ${projectTiles.length} · ${category.toUpperCase()}`;
    }

    if (scrollIntoView) {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => applyProjectFilter(pill.dataset.filter, false));
  });

  arsenalCards.forEach((card) => {
    card.addEventListener("click", () => {
      const cat = card.dataset.filter;
      const isAlreadyActive = card.classList.contains("active");
      applyProjectFilter(isAlreadyActive ? "all" : cat, !isAlreadyActive);
    });
  });

  document.getElementById("reset-arsenal-filter")?.addEventListener("click", () => {
    applyProjectFilter("all", false);
  });

  /* --------------------------------------------------------------------------
     Project Case-Study Modal
     -------------------------------------------------------------------------- */
  const modalBackdrop = document.getElementById("project-modal");
  const modalImg = document.getElementById("modal-img");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalDesc = document.getElementById("modal-desc");
  const modalPhases = document.getElementById("modal-phases");
  const modalTags = document.getElementById("modal-tags");
  const modalGh = document.getElementById("modal-gh");
  const modalCloseBtn = document.getElementById("modal-close");

  let lastFocused = null;

  function openProjectModal(key) {
    const data = PROJECT_DATA[key];
    if (!data || !modalBackdrop) return;
    lastFocused = document.activeElement;

    modalImg.src = data.image;
    modalImg.alt = data.title;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalMetrics.textContent = data.metrics;
    modalDesc.textContent = data.description;
    modalTags.innerHTML = data.tags.map((t) => `<span class="tech-mini">${t}</span>`).join("");

    if (data.phases && data.phases.length) {
      modalPhases.style.display = "grid";
      modalPhases.innerHTML = data.phases
        .map(
          (ph) => `
          <div class="modal-phase">
            <h4>${ph.title}</h4>
            <p>${ph.body}</p>
          </div>
        `
        )
        .join("");
    } else {
      modalPhases.style.display = "none";
      modalPhases.innerHTML = "";
    }

    if (data.github) {
      modalGh.style.display = "inline-flex";
      modalGh.href = data.github;
    } else {
      modalGh.style.display = "none";
    }

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop?.classList.contains("open")) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  projectTiles.forEach((tile) => {
    tile.addEventListener("click", (e) => {
      if (e.target.closest("a.gh-icon-link")) return;
      openProjectModal(tile.dataset.project);
    });
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("a.gh-icon-link")) return;
        e.preventDefault();
        openProjectModal(tile.dataset.project);
      }
    });
  });

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeStudio();
      setDrawerOpen(false);
    }
  });

  /* --------------------------------------------------------------------------
     Copy Email CTA
     -------------------------------------------------------------------------- */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.emailValue || "purushothaman.s@northeastern.edu";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied · ${email}`);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  /* --------------------------------------------------------------------------
     Scroll Reveal Choreography (with fast-scroll / anchor-jump safeguard)
     -------------------------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (!reducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    const sweepPassedReveals = () => {
      const limit = window.innerHeight * 1.08;
      for (const el of revealEls) {
        if (!el.classList.contains("visible") && el.getBoundingClientRect().top < limit) {
          el.classList.add("visible");
          io.unobserve(el);
        }
      }
    };
    window.addEventListener("scroll", sweepPassedReveals, { passive: true });
    sweepPassedReveals();
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
