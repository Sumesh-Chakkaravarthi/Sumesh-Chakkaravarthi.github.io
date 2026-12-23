/* ==========================================================================
   Sumesh Chakkaravarthi · Editorial Applied Intelligence Portfolio
   6 Live Reference Palettes • Project Filtering • Deep Case Study Modal
   ========================================================================== */

(function () {
  "use strict";

  const PALETTES = [
    {
      id: "butter",
      name: "Butter Coral",
      ref: "#F5E8CC · #F34E3D · #55263D",
      swatches: ["#F5E8CC", "#F34E3D", "#55263D"],
      heroArt: "assets/img/hd/project-university.jpg",
      heroPos: "66% 48%",
    },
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
      id: "mandarin",
      name: "Mandarin Forest",
      ref: "#FD550A · #015D47 · #E0F354",
      swatches: ["#015D47", "#FD550A", "#E0F354"],
      heroArt: "assets/img/hd/project-streampulse.jpg",
      heroPos: "58% 48%",
    },
  ];

  const PROJECT_DATA = {
    capstone: {
      kicker: "01 // Flagship Capstone · Northeastern University",
      title: "SGC Growth Intelligence: Strategic Partner and Vendor Dashboard",
      metrics: "5,000+ Records · 200+ Accounts · 40% Effort Reduced · 3 Phases",
      image: "assets/img/hd/project-capstone.jpg",
      description:
        "Built as a flagship graduate analytics capstone, SGC Growth Intelligence turns fragmented spreadsheets and disconnected vendor directories into a single governed decision platform. Spanning relational database engineering, geospatial business intelligence, and applied machine learning vendor scoring, the system enables leadership to discover underserved regions, evaluate partner capacity, and prioritize outreach with measurable speed and accuracy.",
      tags: ["PostgreSQL", "Python", "Tableau", "Power BI", "ETL", "Geospatial Analytics", "Applied ML"],
      github: "",
      phases: [
        {
          title: "Phase 1 · Data Engineering",
          body: "Designed normalized PostgreSQL schemas, automated Python extraction and loading pipelines across more than 5,000 records, and deployed fuzzy deduplication logic to reconcile naming inconsistencies and eliminate duplicate partner profiles.",
        },
        {
          title: "Phase 2 · Business Intelligence",
          body: "Published interactive Tableau and Power BI workbooks featuring geospatial heat maps, industry sector rollups, and spatial clustering overlays covering more than 200 strategic target accounts for executive reviews.",
        },
        {
          title: "Phase 3 · Applied ML Bridge",
          body: "Introduced predictive vendor scoring features alongside automated metric tracking jobs, allowing account teams to rank expansion prospects consistently and reducing manual analyst reporting effort by 40%.",
        },
      ],
      architecture: [
        "Normalized PostgreSQL star schema preserving partner lineage, audit timestamps, and repeatable migration scripts.",
        "Fuzzy string matching and entity resolution pipelines consolidating conflicting vendor titles across source exports.",
        "Dual BI presentation layer separating executive scorecards in Power BI from deep geographic exploration in Tableau.",
      ],
      outcomes: [
        "Unified over 5,000 raw records into a single clean analytical source of truth with zero duplicate account entries.",
        "Accelerated regional market prioritization across more than 200 strategic partner and vendor accounts.",
        "Reduced recurring manual data preparation and presentation assembly time by 40% each reporting cycle.",
      ],
    },
    falsifysql: {
      kicker: "02 // Dec 2026 · Neurosymbolic SQL Verification and RLVR",
      title: "FalsifySQL",
      metrics: "100.0% BTR (vs. 0.0% raw) · 0.0% FSR (vs. 93.1%) · 8.59 ms P50 / 91.77 ms P95",
      image: "assets/img/hd/project-falsifysql.jpg",
      description:
        "Syntax errors fail loudly and harmlessly. The costly enterprise failure occurs when an AI data agent generates SQL that compiles cleanly, runs in milliseconds, and silently returns plausible yet mathematically wrong executive metrics. FalsifySQL places a deterministic, statistical, causal, and reinforcement learning verification plane at the Model Context Protocol boundary between AI agents and production warehouses, attempting to falsify every query before a single number leaves the database.",
      tags: ["Python", "sqlglot[c]", "DoWhy", "EconML", "MAPIE", "PELT", "QLoRA GRPO", "vLLM", "XGrammar", "FastMCP", "PGVector", "Kubernetes"],
      github: "https://github.com/Sumesh-Chakkaravarthi/falsifysql",
      phases: [
        {
          title: "Gate 1 · AST and Grain Profiling",
          body: "Uses sqlglot[c] AST allowlists, dangerous UDF blocks, tenant predicate injection, EXPLAIN dry runs, and empirical grain functional dependency profiling to catch 1:N fan out chasm traps, 90 day snapshot sum overcounts, partial period bias, and fabricated filter enums.",
        },
        {
          title: "Gate 2 · Regime and Conformal Checks",
          body: "Runs ruptures PELT L2 changepoint segmentation linked to versioned business context commits, paired with split conformalized quantile regression, adaptive conformal inference, an anytime valid online martingale test, and Shapley slice attributions.",
        },
        {
          title: "Gate 3 and Layer 4 · Causal and RLVR",
          body: "Executes DoWhy and EconML doubly robust AIPW estimation with placebo permutation refutation on causal prompts, then repairs broken SQL using 4 bit QLoRA GRPO on Qwen3 8B with XGrammar EBNF constraints verified on an adversarial Counterexample Micro DB.",
        },
      ],
      architecture: [
        "Decouples SQL generation from mathematical falsification so language models can never grade their own arithmetic.",
        "Four signal deterministic GRPO reward combining syntax safety (0.20), clean grain invariants (0.25), counterexample execution accuracy (0.40), and calibrated abstention (0.15).",
        "Counterexample Micro DB duplicates child rows and appends snapshot partitions so reward hacking repairs fail immediately.",
        "Ships as a FastMCP gateway supporting both stdio and Streamable HTTP transports, Postgres with PGVector context memory, and automated SQL pull request guards.",
      ],
      outcomes: [
        "Achieved 100.0% Business Truth Rate across 260 adversarial SilentSQL Bench tasks compared with 0.0% for unguarded SQL and 80.0% for detection alone.",
        "Reduced False Success Rate from 93.1% raw down to 0.0% while holding 100.0% precision on clean control queries.",
        "Delivered 8.59 ms median latency and 91.77 ms P95 latency at the MCP gateway boundary.",
      ],
    },
    vigilrt: {
      kicker: "03 // Dec 2026 · White Box vLLM Runtime Control Plane",
      title: "VigilRT",
      metrics: "1.000 AUROC (vs. 0.068) · 16,000× Mem Reduction · 12.71 GB VRAM @ 32K FP8 · 18/18 CI",
      image: "assets/img/hd/hero-onyx-vigilrt.jpg",
      description:
        "External LLM judges add latency and inherit the exact same context rot and prompt hijacking vulnerabilities as the agent they monitor. VigilRT instruments live Qwen3 8B transformer activations directly inside vLLM through zero fork entry points, detecting indirect prompt injection, context degradation, and repetitive tool loops before an irreversible action executes. Every engineering choice respects GPU memory math, CUDA graph capture rules, and strict sequential error control.",
      tags: ["Python", "PyTorch", "vLLM Plugins", "CUDA Graphs", "Fisher LDA", "Conformal E Processes", "SLERP", "OpenTelemetry", "FastAPI"],
      github: "https://github.com/Sumesh-Chakkaravarthi/vigilrt",
      phases: [
        {
          title: "Tier 0 · Zero Fork Telemetry",
          body: "Packages exclusively through vllm.general_plugins and vllm.endpoint_plugins with an idempotent guard and environment kill switch. Captures boundary residual states at layers 18, 24, and 30 and computes linear boundary attention directly over resident paged K blocks with 4:1 grouped query head expansion.",
        },
        {
          title: "Tier 1 · Probes and Steering",
          body: "Runs three FP32 bottleneck MLP probes totaling 1.57M parameters alongside diagonal Fisher LDA head weighting that preserves signal across multi turn distractor heads. Triggers branchless CUDA graph safe SLERP spherical steering preserving exact residual vector norms.",
        },
        {
          title: "Tier 2 and 3 · Surgery and Proxy",
          body: "Performs turn boundary context surgery evicting noisy tool payloads into compact handle teasers to protect prefix caching, backed by a deterministic MCP v2 proxy enforcing CAREFUL Bench effect labels, idempotency deduplication, and OpenTelemetry traces.",
        },
      ],
      architecture: [
        "Drops 16K token attention memory 16,000× from 64.00 GB down to 4.00 MB by scoring only the boundary query against active post RoPE K cache blocks (0.537 GFLOPs, roughly 0.133 ms bandwidth read on RTX 4090).",
        "Eliminates naive posterior odds squaring via Bayes prior odds correction and pairs predictable betting martingales with supremum conformal calibration plus Clopper Pearson conservatism and Kolmogorov Smirnov drift tracking.",
        "Ships a TextReminderBaseline ablation mode and exact single 24 GB GPU budget: 8.19 GB FP8 weights, 4.50 GB 32K KV cache, 6.01 MB probes, 4.00 MB attention buffer, and 128.0 KiB steering bank.",
      ],
      outcomes: [
        "Reached 1.000 multi turn AUROC with diagonal Fisher LDA weighting versus 0.068 for unweighted attention averaging.",
        "Attained 1.000 detection rate (confidence interval 0.963 to 1.0) at a calibrated false alarm rate of 0.03 with alpha 0.05 across 200 sequential episodes.",
        "Preserved residual L2 norms under SLERP steering with maximum drift of 9.54 × 10⁻⁷ and passed 18 of 18 automated CI tests in 0.21 seconds.",
      ],
    },
    streampulse: {
      kicker: "04 // Nov 2026 · Industrial IIoT Telemetry and PINN Engine",
      title: "StreamPulse AI",
      metrics: "5,240 pkts/s · 2.1 ms P50 / 14.2 ms P99 · 0.00% Packet Loss · 45 Day RUL",
      image: "assets/img/hd/project-streampulse.jpg",
      description:
        "Purely statistical anomaly detectors produce overwhelming false alerts on industrial instrumentation because they ignore physical chemistry. StreamPulse AI fuses distributed Kafka streaming with physics informed neural constraints encoding Nernstian potentiometric slope envelopes and Cottrell diffusion decay curves directly into the live monitoring pipeline. When hardware drift occurs, explainable TreeSHAP attributions feed a reasoning diagnostic agent grounded in formal laboratory standard operating procedures.",
      tags: ["Python", "FastAPI", "Redpanda Kafka", "PINNs", "TreeSHAP", "CoT Agents", "TimescaleDB", "Prometheus", "Locust"],
      github: "https://github.com/Sumesh-Chakkaravarthi/StreamPulse-AI",
      phases: [
        {
          title: "Ingestion and Resilience",
          body: "Streams high volume industrial sensor packets through Redpanda Kafka into 18 FastAPI endpoints and live WebSocket feeds, persisting time series history in TimescaleDB while buffering offline packets safely in SQLite edge storage during network interruptions.",
        },
        {
          title: "Physics Guardrails and Drift",
          body: "Combines hard Nernstian (54 to 62 mV/pH) and Cottrell electrochemical bounds with Isolation Forest scoring and sequential drift autoencoders to separate genuine probe fouling or electrolyte depletion from benign transient noise.",
        },
        {
          title: "Diagnostics and RUL Twins",
          body: "Feeds ranked TreeSHAP feature contributions into a chain of thought diagnostic agent retrieving ASTM D1293, EPA 180.1, and ISO 17025 standard procedures, alongside digital twin forecasts tracking 45 day remaining useful life.",
        },
      ],
      architecture: [
        "Store and forward SQLite edge buffering guarantees zero lost sensor frames through transient plant connectivity drops.",
        "Decoupled ingestion, physics scoring, diagnostic reasoning, and Prometheus observability exporters allow horizontal scaling without starving live dashboards.",
        "Structured SOP retrieval constrains language model recommendations strictly to verifiable regulatory calibration steps.",
      ],
      outcomes: [
        "Sustained 5,240 packets per second under Locust load testing with 2.1 ms median latency, 14.2 ms P99 latency, and 0.00% packet loss.",
        "Exposed production Prometheus metrics enabling instant alert routing across slope drift, impedance variance, and queue backpressure.",
        "Extended proactive maintenance visibility to 45 days of modeled sensor remaining useful life.",
      ],
    },
    taxi: {
      kicker: "05 // Large Scale Predictive Modeling",
      title: "Multi City Taxi Fare Prediction",
      metrics: "4M+ Trips · 5 Major US Cities · R² = 0.996",
      image: "assets/img/hd/project-taxi.jpg",
      description:
        "Urban mobility pricing shifts sharply across city regulations, airport flat rates, rush hour congestion, and nonlinear distance tiers. This large scale modeling initiative unifies over four million trip records across New York City, Washington DC, San Francisco, Chicago, and Austin into one disciplined regression benchmark engineered to prevent data leakage while accurately explaining fare variance across completely different municipal economies.",
      tags: ["Python", "XGBoost", "Gradient Boosting", "Random Forest", "Scikit Learn", "Geospatial Engineering"],
      github: "",
      architecture: [
        "Harmonized heterogeneous municipal schemas covering pickup coordinates, dropoff coordinates, timestamps, passenger counts, and city specific tariff zones.",
        "Engineered leak free temporal encodings, haversine and directional corridor features, airport zone flags, and congestion hour interactions.",
        "Evaluated Gradient Boosting, XGBoost, and Random Forest regressors under strict out of sample validation to balance predictive accuracy with inference speed.",
      ],
      outcomes: [
        "Achieved R² of 0.996 across more than 4 million trip records spanning five major metropolitan markets.",
        "Isolated nonlinear surge effects and corridor distance thresholds supporting transparent pricing comparisons across cities.",
        "Established repeatable feature pipelines preventing target leakage common in raw taxicab fare notebooks.",
      ],
    },
    university: {
      kicker: "06 // Conversational AI and Cloud Data Systems",
      title: "University Explorer AI Chatbot",
      metrics: "7,000+ Institutions · 40% Query Latency ↓ · PostgreSQL and OpenShift",
      image: "assets/img/hd/project-university.jpg",
      description:
        "Prospective students routinely struggle to compare tuition, admissions selectivity, graduation outcomes, and academic programs buried across massive federal education tables. University Explorer pairs an autonomous LangChain retrieval agent with PostgreSQL and PGVector semantic search over more than 7,000 institutional IPEDS records, deployed behind containerized REST services orchestrated on Kubernetes and Red Hat OpenShift for dependable enterprise throughput.",
      tags: ["Python", "LangChain", "RAG", "AWS", "PostgreSQL", "PGVector", "Docker", "Kubernetes", "Red Hat OpenShift"],
      architecture: [
        "Engineered structured ETL pipelines unifying federal IPEDS records inside PostgreSQL augmented with PGVector embeddings for hybrid keyword and semantic lookup.",
        "Built REST retrieval endpoints and dynamic caching alongside concurrent inference logic developed in collaboration with Akamai engineering practices.",
        "Migrated database and application containers securely onto Red Hat OpenShift with Kubernetes horizontal scaling and health probes.",
      ],
      outcomes: [
        "Grounded conversational answers across more than 7,000 higher education institutions, eliminating unverified admissions hallucinations.",
        "Reduced multi query response latency by 40% through dynamic caching and tuned vector indexing.",
        "Delivered reliable containerized cloud operations ready for concurrent seasonal admissions spikes.",
      ],
    },
    disparity: {
      kicker: "07 // Statistical Inference and Civic Data",
      title: "Traffic Stop Disparity Analysis",
      metrics: "Stanford Open Policing · Hypothesis Tests and Regression",
      image: "assets/img/hd/project-disparity.jpg",
      description:
        "Public policy discussions require careful statistical discipline rather than anecdotal summaries. Working with the Stanford Open Policing dataset, this study examines racial and age based differences in traffic enforcement stops, searches, and outcomes through transparent assumption checks, controlled regression modeling, and clear publication visuals built in R.",
      tags: ["R", "ggplot2", "Hypothesis Testing", "Linear Regression", "Statistical Auditing"],
      architecture: [
        "Cleaned missing demographic fields, normalized timestamp intervals, and documented filtering rules to ensure reproducible civic auditing.",
        "Combined two sample t tests with multivariable linear regression controlling for time of day, location context, and stop category.",
        "Produced accessible layered ggplot2 visualizations communicating confidence intervals and effect sizes to policy readers.",
      ],
      outcomes: [
        "Surfaced statistically significant enforcement and search disparity patterns backed by transparent test statistics rather than raw counts alone.",
        "Created reusable R analytical scripts enabling rapid cross jurisdiction comparison.",
      ],
    },
    timeseries: {
      kicker: "08 // Healthcare Demand Forecasting",
      title: "Time Series Prescription Demand Forecasting",
      metrics: "4 Years Medicare Data · MAPE Under 8% · 25% Fewer Stockouts",
      image: "assets/img/hd/project-timeseries.jpg",
      description:
        "Medication inventory imbalance creates both costly waste and critical patient access gaps. Spanning four years of national Medicare prescription records, this forecasting pipeline cleans seasonal claims noise, benchmarks classical statistical models rigorously via rolling window cross validation, and delivers interactive Tableau views helping operations planners anticipate surges well ahead of peak dispensing months.",
      tags: ["Python", "ARIMA", "Exponential Smoothing", "Statsmodels", "Tableau", "SQL"],
      architecture: [
        "Built automated Python and SQL extraction pipelines aggregating four years of Medicare claims into consistent monthly demand series.",
        "Benchmarked seasonal ARIMA and Exponential Smoothing models using rolling window validation and residual autocorrelation diagnostics.",
        "Translated point forecasts and uncertainty bands into executive Tableau dashboards tailored for supply chain planners.",
      ],
      outcomes: [
        "Achieved mean absolute percentage error under 8% across forward rolling evaluation horizons.",
        "Reduced projected inventory stockout exposure by 25% through earlier seasonal replenishment signals.",
      ],
    },
    fraud: {
      kicker: "09 // Anomaly Detection and Financial Risk",
      title: "Online Payment Fraud Detection",
      metrics: "92% Accuracy · PyTorch and SMOTE · Docker and SHAP",
      image: "assets/img/hd/project-fraud.jpg",
      description:
        "Payment fraud represents a tiny fraction of transaction volume, making naive accuracy misleading and black box denials unacceptable to compliance analysts. This containerized risk scoring pipeline trains balanced PyTorch neural models and tuned tree ensembles with SMOTE oversampling, prioritizing recall and ROC AUC while surfacing transparent SHAP feature explanations so review teams immediately understand why each alert fired.",
      tags: ["Python", "PyTorch", "Scikit Learn", "SMOTE", "GridSearchCV", "SHAP", "Docker", "Tableau"],
      architecture: [
        "Addressed severe class imbalance via SMOTE resampling inside validation folds only, preventing inflated synthetic metrics.",
        "Tuned models with GridSearchCV and evaluated precision, recall, and ROC AUC alongside overall classification accuracy.",
        "Packaged inference inside Docker containers and exported SHAP risk drivers to intuitive Tableau investigation dashboards.",
      ],
      outcomes: [
        "Achieved 92% classification accuracy while prioritizing fraud recall for high risk transaction capture.",
        "Accelerated manual analyst triage by exposing clear feature level explanations behind every flagged transaction.",
      ],
    },
    arvr: {
      kicker: "10 // Spatial Computing and Voice AI",
      title: "Smart Education AR and VR Platform",
      metrics: "+30% Engagement · Custom Voice AI (JESSIE)",
      image: "assets/img/hd/project-arvr.jpg",
      description:
        "Remedial learners frequently disengage from passive textbooks and flat video lessons. Smart Education reimagines foundational instruction inside interactive spatial environments built with Unity and Unreal Engine, enhanced by JESSIE, a custom Python voice assistant that answers questions naturally and adapts pacing from live learner interaction telemetry.",
      tags: ["Unity", "Unreal Engine", "Python", "AR and VR", "Voice AI", "Interaction Analytics"],
      architecture: [
        "Designed tactile three dimensional lesson modules in Unity and Unreal Engine optimized for responsive frame pacing.",
        "Integrated JESSIE, a custom Python conversational voice assistant supporting hands free guidance inside spatial scenes.",
        "Captured granular session interaction metrics feeding personalized pacing dashboards for instructors.",
      ],
      outcomes: [
        "Increased measured student engagement by 30% compared with conventional static remedial study materials.",
        "Demonstrated practical fusion of spatial rendering, voice interfaces, and educational telemetry in one cohesive prototype.",
      ],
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
     Palette Studio · 6 Live Reference Themes with Native HD Hero Crossfade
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
      localStorage.setItem("sc-portfolio-palette-v2", palette.id);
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

  // Load persisted palette or default to Butter Coral (IMG_1743)
  let initialPalette = "butter";
  try {
    const saved = localStorage.getItem("sc-portfolio-palette-v2");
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
  const sectionIds = ["home", "about", "identity", "skills", "architecture", "projects", "experience", "certifications", "resume"];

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

    const modalDeep = document.getElementById("modal-deep-grid");
    if (modalDeep) {
      const hasArch = Array.isArray(data.architecture) && data.architecture.length;
      const hasOut = Array.isArray(data.outcomes) && data.outcomes.length;
      if (hasArch || hasOut) {
        modalDeep.style.display = "grid";
        modalDeep.innerHTML = `
          ${hasArch ? `<div class="modal-deep-card"><h4>Engineering Decisions</h4><ul>${data.architecture.map((item) => `<li>${item}</li>`).join("")}</ul></div>` : ""}
          ${hasOut ? `<div class="modal-deep-card"><h4>Verified Impact</h4><ul>${data.outcomes.map((item) => `<li>${item}</li>`).join("")}</ul></div>` : ""}
        `;
      } else {
        modalDeep.style.display = "none";
        modalDeep.innerHTML = "";
      }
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
