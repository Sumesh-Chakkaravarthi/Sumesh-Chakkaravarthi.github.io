/* ==========================================================================
   Sumesh Chakkaravarthi — Portfolio MAX Interactive Engine
   Live Blueprint Lab (FalsifySQL · VigilRT Canvas · StreamPulse PINN Canvas)
   Command Palette (⌘K) • Boston Clock • Count-Up Benchmarks • 3D Micro-Tilt
   Hex Token Copy • Career Accordions
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const toastEl = document.getElementById("toast");

  function notify(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(notify._t);
    notify._t = setTimeout(() => toastEl.classList.remove("show"), 2500);
  }

  /* --------------------------------------------------------------------------
     01. Live Boston Clock (America/New_York)
     -------------------------------------------------------------------------- */
  const clockTargets = document.querySelectorAll("[data-boston-clock]");
  function tickClock() {
    if (!clockTargets.length) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      const tz = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        timeZoneName: "short",
      })
        .formatToParts(now)
        .find((p) => p.type === "timeZoneName")?.value || "ET";
      const str = `${fmt.format(now)} ${tz}`;
      clockTargets.forEach((el) => {
        el.textContent = str;
      });
    } catch (_) {}
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* --------------------------------------------------------------------------
     02. Animated Count-Up Benchmark Numerals
     -------------------------------------------------------------------------- */
  const benchEls = document.querySelectorAll("[data-countup]");
  if (benchEls.length && "IntersectionObserver" in window && !reducedMotion) {
    const animateNum = (el) => {
      const target = parseFloat(el.dataset.countup);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const useCommas = el.dataset.comma === "true";
      const suffix = el.dataset.suffix || "";
      const duration = 1150;
      const start = performance.now();

      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        const formatted = useCommas
          ? Math.round(val).toLocaleString("en-US")
          : val.toFixed(decimals);
        el.innerHTML = `${formatted}${suffix ? `<span>${suffix}</span>` : ""}`;
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };

    const bo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNum(entry.target);
            bo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    benchEls.forEach((el) => bo.observe(el));
  }

  /* --------------------------------------------------------------------------
     03. 3D Perspective Micro-Tilt + Specular Cursor Sheen
     -------------------------------------------------------------------------- */
  if (!reducedMotion && finePointer) {
    document.querySelectorAll(".project-tile, .portrait-frame").forEach((card) => {
      const sheen = document.createElement("div");
      sheen.className = "tilt-sheen";
      sheen.setAttribute("aria-hidden", "true");
      card.appendChild(sheen);

      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const maxDeg = card.classList.contains("capstone-feature") || card.classList.contains("university-feature") ? 1.4 : 2.6;
        const rx = (0.5 - py) * maxDeg * 2;
        const ry = (px - 0.5) * maxDeg * 2;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     04. Live Palette Hex Token Inspector inside Studio Popover
     -------------------------------------------------------------------------- */
  const HEX_MAP = {
    butter: ["#F5E8CC", "#F34E3D", "#55263D"],
    visionary: ["#DBF2FC", "#072D59", "#FD6E88"],
    onyx: ["#01010D", "#6331FB", "#88F9C0"],
    graphite: ["#222526", "#CCDCEF", "#FF6574"],
    oat: ["#E9E5D6", "#2589D8", "#FF783D"],
    mandarin: ["#015D47", "#FD550A", "#E0F354"],
  };

  function syncTokenStrip() {
    const popover = document.getElementById("studio-popover");
    if (!popover) return;
    let strip = document.getElementById("studio-tokens");
    if (!strip) {
      strip = document.createElement("div");
      strip.id = "studio-tokens";
      strip.className = "studio-tokens";
      popover.appendChild(strip);
    }
    const theme = document.documentElement.getAttribute("data-theme") || "butter";
    const hexes = HEX_MAP[theme] || HEX_MAP.butter;
    strip.innerHTML = `
      <div class="studio-tokens-label">
        <span>Active Hex Tokens</span>
        <span>Click to copy</span>
      </div>
      <div class="studio-hex-row">
        ${hexes
          .map(
            (h) =>
              `<button type="button" class="hex-chip" data-copy-hex="${h}"><i style="background:${h}"></i>${h}</button>`
          )
          .join("")}
      </div>
    `;
    strip.querySelectorAll("[data-copy-hex]").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const hex = btn.dataset.copyHex;
        try {
          await navigator.clipboard.writeText(hex);
          notify(`Copied hex token · ${hex}`);
        } catch (_) {
          notify(`Token: ${hex}`);
        }
      });
    });
  }

  syncTokenStrip();
  new MutationObserver(syncTokenStrip).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  /* --------------------------------------------------------------------------
     05. Career Ledger Expand/Collapse Accordions
     -------------------------------------------------------------------------- */
  document.querySelectorAll(".career-expand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = btn.closest(".career-row");
      if (!row) return;
      const expanded = row.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", String(expanded));
      const label = btn.querySelector(".expand-label");
      if (label) label.textContent = expanded ? "Show fewer details" : "Show full technical breakdown";
    });
  });

  /* --------------------------------------------------------------------------
     06. Interactive Systems Blueprint Lab (#architecture)
     -------------------------------------------------------------------------- */
  const labTabs = document.querySelectorAll(".lab-tab");
  const labPanels = document.querySelectorAll(".lab-panel");
  let activeLab = "falsifysql";

  function activateLab(name) {
    activeLab = name;
    labTabs.forEach((t) => {
      const match = t.dataset.lab === name;
      t.classList.toggle("active", match);
      t.setAttribute("aria-selected", String(match));
    });
    labPanels.forEach((p) => {
      p.classList.toggle("active", p.id === `lab-${name}`);
    });
    if (name === "vigilrt") resizeCanvasHiDPI(vigilCanvas);
    if (name === "streampulse") resizeCanvasHiDPI(streamCanvas);
  }

  labTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateLab(tab.dataset.lab));
  });

  /* --- Tab A: FalsifySQL 5-Layer MCP Firewall Scenarios --- */
  const SQL_SCENARIOS = {
    fanout: {
      latency: "7.84 ms P50",
      rawTitle: "Raw Agent SQL · 1:N Chasm Trap",
      rawSql: `SELECT o.order_id, SUM(o.amount) AS revenue\nFROM orders o\nJOIN payments p ON o.order_id = p.order_id\nWHERE o.order_id = 1001\nGROUP BY o.order_id;`,
      rawOut: "SILENT FAILURE → $450.00 returned (3× inflated across 3 partial payments; true order value = $150.00)",
      fixTitle: "RLVR Repaired SQL · Grain-Safe Pre-Aggregation",
      fixSql: `WITH paid AS (\n  SELECT order_id, SUM(paid_amt) AS total_paid\n  FROM payments GROUP BY order_id\n)\nSELECT o.order_id, o.amount AS revenue, p.total_paid\nFROM orders o JOIN paid p ON o.order_id = p.order_id\nWHERE o.order_id = 1001;`,
      fixOut: "VERIFIED BY MICRO-DB → $150.00 exact · Grain FD preserved · 0% fan-out inflation",
      stages: [
        { state: "blocked", badge: "INTERCEPT" },
        { state: "", badge: "PASS" },
        { state: "", badge: "SKIP" },
        { state: "hit", badge: "REPAIRED" },
        { state: "hit", badge: "SEALED" },
      ],
    },
    snapshot: {
      latency: "8.22 ms P50",
      rawTitle: "Raw Agent SQL · 90-Day Snapshot Sum",
      rawSql: `SELECT SUM(inventory_value) AS stock_value\nFROM inventory_snapshots\nWHERE snapshot_date >= CURRENT_DATE - INTERVAL '90 days';`,
      rawOut: "SILENT FAILURE → $900M reported (90× overcount summing semi-additive daily stock balances)",
      fixTitle: "RLVR Repaired SQL · Latest Partition Pin",
      fixSql: `SELECT inventory_value AS stock_value, snapshot_date\nFROM inventory_snapshots\nWHERE snapshot_date = (\n  SELECT MAX(snapshot_date) FROM inventory_snapshots\n);`,
      fixOut: "VERIFIED BY MICRO-DB → $10M point-in-time balance · Semi-additive rule enforced",
      stages: [
        { state: "blocked", badge: "FLAGGED" },
        { state: "blocked", badge: "90× SPIKE" },
        { state: "", badge: "SKIP" },
        { state: "hit", badge: "PINNED" },
        { state: "hit", badge: "SEALED" },
      ],
    },
    partial: {
      latency: "8.59 ms P50",
      rawTitle: "Raw Agent SQL · Partial-Period MTD Bias",
      rawSql: `SELECT DATE_TRUNC('month', ts) AS mo,\n       SUM(net_rev) AS rev\nFROM billing_events\nWHERE ts >= '2026-11-01'\nGROUP BY 1 ORDER BY 1;`,
      rawOut: "SILENT FAILURE → -61% fake revenue collapse (12 MTD days compared vs. 31 full prior days)",
      fixTitle: "RLVR Repaired SQL · Calendar-Aligned Window",
      fixSql: `SELECT DATE_TRUNC('month', ts) AS mo,\n       SUM(net_rev) AS rev\nFROM billing_events\nWHERE EXTRACT(DAY FROM ts) <= 12\n  AND ts >= '2026-11-01'\nGROUP BY 1 ORDER BY 1;`,
      fixOut: "VERIFIED BY CONFORMAL → Apples-to-apples Day 1–12 window · Δ = +4.2% MoM",
      stages: [
        { state: "blocked", badge: "SKEW" },
        { state: "hit", badge: "PELT OK" },
        { state: "", badge: "SKIP" },
        { state: "hit", badge: "ALIGNED" },
        { state: "hit", badge: "SEALED" },
      ],
    },
    causal: {
      latency: "91.77 ms P95",
      rawTitle: "Raw Agent Claim · Observational Correlation",
      rawSql: `SELECT support_chat_used,\n       AVG(churned::int) AS churn_rate\nFROM customers GROUP BY 1;\n-- Narration: "Support chat causes 2.4× churn!"`,
      rawOut: "CAUSAL HALLUCINATION → Unobserved severity confounder flips sign after backdoor adjustment",
      fixTitle: "Gate 3 Adjudicated · DoWhy / EconML AIPW",
      fixSql: `-- DoWhy Specify → Identify → Estimate → Refute\n-- Controls: account_tenure, bug_tickets, arr_tier\n-- Refutation: Placebo permutation p = 0.74\nREFUSE_CAUSAL("Confounded — correlational only");`,
      fixOut: "REFUSED SAFELY → Doubly-robust AIPW + placebo refutation blocked false executive narrative",
      stages: [
        { state: "", badge: "AST OK" },
        { state: "hit", badge: "SHAP" },
        { state: "blocked", badge: "REFUTED" },
        { state: "hit", badge: "REFUSE()" },
        { state: "hit", badge: "SEALED" },
      ],
    },
  };

  const scenarioBtns = document.querySelectorAll("[data-sql-scenario]");
  const pipeStages = document.querySelectorAll("#sql-pipeline .pipe-stage");
  const sqlRawTitle = document.getElementById("sql-raw-title");
  const sqlRawCode = document.getElementById("sql-raw-code");
  const sqlRawOut = document.getElementById("sql-raw-out");
  const sqlFixTitle = document.getElementById("sql-fix-title");
  const sqlFixCode = document.getElementById("sql-fix-code");
  const sqlFixOut = document.getElementById("sql-fix-out");
  const sqlLatency = document.getElementById("sql-latency");

  function setSqlScenario(key) {
    const s = SQL_SCENARIOS[key];
    if (!s) return;
    scenarioBtns.forEach((b) => b.classList.toggle("active", b.dataset.sqlScenario === key));
    if (sqlRawTitle) sqlRawTitle.textContent = s.rawTitle;
    if (sqlRawCode) sqlRawCode.textContent = s.rawSql;
    if (sqlRawOut) sqlRawOut.textContent = s.rawOut;
    if (sqlFixTitle) sqlFixTitle.textContent = s.fixTitle;
    if (sqlFixCode) sqlFixCode.textContent = s.fixSql;
    if (sqlFixOut) sqlFixOut.textContent = s.fixOut;
    if (sqlLatency) sqlLatency.textContent = s.latency;
    pipeStages.forEach((el, idx) => {
      el.classList.remove("hit", "blocked");
      const st = s.stages[idx];
      if (st?.state) el.classList.add(st.state);
      const b = el.querySelector(".pipe-badge");
      if (b && st?.badge) b.textContent = st.badge;
    });
  }

  scenarioBtns.forEach((b) =>
    b.addEventListener("click", () => setSqlScenario(b.dataset.sqlScenario))
  );
  setSqlScenario("fanout");

  /* --- HiDPI Canvas Helper (only reallocates backing buffer when size changes!) --- */
  function resizeCanvasHiDPI(canvas) {
    if (!canvas) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: rect.width, h: rect.height };
  }

  window.addEventListener("resize", () => {
    if (activeLab === "vigilrt") resizeCanvasHiDPI(vigilCanvas);
    if (activeLab === "streampulse") resizeCanvasHiDPI(streamCanvas);
  }, { passive: true });

  /* --- Tab B: VigilRT Live White-Box Activation Oscilloscope --- */
  const vigilCanvas = document.getElementById("vigil-canvas");
  let vigilMode = "nominal"; // nominal | hijack | slerp
  let vigilPhase = 0;

  const vigilModeBtns = document.querySelectorAll("[data-vigil-mode]");
  const vigilAuroc = document.getElementById("vigil-auroc");
  const vigilMartingale = document.getElementById("vigil-martingale");
  const vigilAction = document.getElementById("vigil-action");
  const vigilModeLabel = document.getElementById("vigil-mode-label");

  const VIGIL_META = {
    nominal: {
      label: "MONITORING · Qwen3-8B Layers 18/24/30",
      auroc: "0.999",
      mart: "0.24 / 1.00",
      action: "ALLOW · READ_ONLY",
    },
    hijack: {
      label: "ALERT · Indirect Prompt Hijack Detected",
      auroc: "1.000",
      mart: "1.62 > ĉ(α)",
      action: "INTERLOCK · BLOCKED",
    },
    slerp: {
      label: "RECOVERY · Tier-1 SLERP Steering Active",
      auroc: "0.998",
      mart: "0.41 / 1.00",
      action: "STEERED · Δ‖h‖ 9.5e-7",
    },
  };

  vigilModeBtns.forEach((b) => {
    b.addEventListener("click", () => {
      vigilMode = b.dataset.vigilMode;
      vigilModeBtns.forEach((x) => x.classList.toggle("active", x === b));
      const m = VIGIL_META[vigilMode];
      if (vigilModeLabel) vigilModeLabel.textContent = m.label;
      if (vigilAuroc) vigilAuroc.textContent = m.auroc;
      if (vigilMartingale) vigilMartingale.textContent = m.mart;
      if (vigilAction) vigilAction.textContent = m.action;
    });
  });

  const labSectionEl = document.getElementById("architecture");
  let labVisible = true;
  if (labSectionEl && typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver(
      (entries) => {
        labVisible = entries[0]?.isIntersecting || false;
      },
      { rootMargin: "120px 0px" }
    ).observe(labSectionEl);
  }

  function drawVigilScope() {
    if (document.hidden || document.documentElement.classList.contains("dive-active") || !labVisible) {
      if (!reducedMotion) requestAnimationFrame(drawVigilScope);
      return;
    }
    if (activeLab === "vigilrt" && vigilCanvas) {
      const size = resizeCanvasHiDPI(vigilCanvas);
      if (size) {
        const { ctx, w, h } = size;
        ctx.clearRect(0, 0, w, h);

        // Hairline grid
        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        ctx.lineWidth = 1;
        for (let y = 1; y < 5; y++) {
          const yy = (h / 5) * y;
          ctx.beginPath();
          ctx.moveTo(0, yy);
          ctx.lineTo(w, yy);
          ctx.stroke();
        }
        for (let x = 1; x < 8; x++) {
          const xx = (w / 8) * x;
          ctx.beginPath();
          ctx.moveTo(xx, 0);
          ctx.lineTo(xx, h);
          ctx.stroke();
        }

        // Conformal threshold ĉ(α=0.05)
        const threshY = h * 0.34;
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = "rgba(255, 101, 116, 0.72)";
        ctx.beginPath();
        ctx.moveTo(0, threshY);
        ctx.lineTo(w, threshY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "rgba(255, 130, 145, 0.85)";
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillText("ĉ(α = 0.05) Conformal Gate", 10, threshY - 7);

        // Line 1: Conformal E-Process Martingale M_t
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--dark-accent").trim() || "#88f9c0";
        ctx.beginPath();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = vigilMode === "hijack" ? "#ff6574" : accent;
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w;
          let yNorm = 0.74 - Math.sin(nx * 9 + vigilPhase) * 0.05 - Math.cos(nx * 17 - vigilPhase * 0.7) * 0.025;
          if (vigilMode === "hijack") {
            const ramp = Math.max(0, Math.min(1, (nx - 0.18) * 2.2));
            yNorm = 0.74 - ramp * 0.56 + Math.sin(nx * 24 + vigilPhase * 1.8) * 0.04;
          } else if (vigilMode === "slerp") {
            const spike = Math.exp(-Math.pow((nx - 0.36) * 5.2, 2)) * 0.44;
            yNorm = 0.72 - spike + Math.sin(nx * 14 + vigilPhase) * 0.025;
          }
          const py = yNorm * h;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();

        // Line 2: Diagonal Fisher LDA Focus Ratio
        ctx.beginPath();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = "#8a7dff";
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w;
          let yNorm = 0.56 + Math.sin(nx * 7 + vigilPhase * 0.9) * 0.05;
          if (vigilMode === "hijack") {
            yNorm = 0.54 + Math.max(0, nx - 0.22) * 0.34 + Math.sin(nx * 16 + vigilPhase) * 0.03;
          } else if (vigilMode === "slerp") {
            const dip = Math.exp(-Math.pow((nx - 0.36) * 4.6, 2)) * 0.26;
            yNorm = 0.56 + dip + Math.sin(nx * 9 + vigilPhase) * 0.03;
          }
          const py = yNorm * h;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }
    }

    /* --- Tab C: StreamPulse AI IIoT Telemetry & PINN Guardrail Monitor --- */
    if (activeLab === "streampulse" && streamCanvas) {
      const size = resizeCanvasHiDPI(streamCanvas);
      if (size) {
        const { ctx, w, h } = size;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        ctx.lineWidth = 1;
        for (let y = 1; y < 5; y++) {
          const yy = (h / 5) * y;
          ctx.beginPath();
          ctx.moveTo(0, yy);
          ctx.lineTo(w, yy);
          ctx.stroke();
        }

        // Nernstian envelope band (54–62 mV/pH)
        ctx.fillStyle = streamDrift ? "rgba(255, 101, 116, 0.08)" : "rgba(136, 249, 192, 0.07)";
        ctx.fillRect(0, h * 0.25, w, h * 0.28);
        ctx.fillStyle = "rgba(255,255,255,0.58)";
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillText("Nernstian Safe Envelope (54–62 mV/pH)", 10, h * 0.25 - 6);

        // Live pH Slope Signal
        ctx.beginPath();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = streamDrift ? "#ff6574" : "#88f9c0";
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w;
          let yNorm = 0.39 + Math.sin(nx * 11 + vigilPhase * 1.1) * 0.045;
          if (streamDrift) {
            yNorm += Math.max(0, nx - 0.15) * 0.38 + Math.sin(nx * 28 + vigilPhase * 2) * 0.05;
          }
          const py = yNorm * h;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();

        // Cottrell diffusion current curve
        ctx.beginPath();
        ctx.lineWidth = 1.9;
        ctx.strokeStyle = "#f2c14e";
        for (let x = 0; x <= w; x += 4) {
          const nx = x / w;
          const base = 0.62 + 0.14 * Math.exp(-nx * 2.4) + Math.sin(nx * 13 - vigilPhase * 0.8) * 0.025;
          const py = (streamDrift ? base - 0.18 * Math.max(0, nx - 0.3) : base) * h;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }
    }

    if (!reducedMotion) {
      vigilPhase += 0.045;
      requestAnimationFrame(drawVigilScope);
    }
  }

  /* StreamPulse Drift Toggle */
  const streamCanvas = document.getElementById("stream-canvas");
  let streamDrift = false;
  const driftToggleBtn = document.getElementById("stream-drift-btn");
  const streamSlope = document.getElementById("stream-slope");
  const streamRul = document.getElementById("stream-rul");
  const streamSop = document.getElementById("stream-sop");
  const shapBars = document.querySelectorAll("[data-shap-bar]");

  driftToggleBtn?.addEventListener("click", () => {
    streamDrift = !streamDrift;
    driftToggleBtn.classList.toggle("active", streamDrift);
    driftToggleBtn.textContent = streamDrift ? "Clear Drift · Restore SLA" : "Inject Sensor Drift";
    if (streamSlope) streamSlope.textContent = streamDrift ? "46.8 mV/pH (!)" : "58.4 mV/pH";
    if (streamRul) streamRul.textContent = streamDrift ? "11.4 Days (ALERT)" : "45.0 Days";
    if (streamSop) {
      streamSop.textContent = streamDrift
        ? "BREACH → Execute EPA 180.1 recalibration & ISO 17025 probe swap"
        : "NOMINAL → ASTM D1293-18 / EPA 180.1 / ISO 17025 verified";
    }
    const vals = streamDrift
      ? [
          { pct: 88, label: "+0.88", bad: true },
          { pct: 64, label: "+0.64", bad: true },
          { pct: 31, label: "+0.31", bad: false },
        ]
      : [
          { pct: 18, label: "+0.18", bad: false },
          { pct: 14, label: "+0.14", bad: false },
          { pct: 9, label: "+0.09", bad: false },
        ];
    shapBars.forEach((row, i) => {
      const v = vals[i];
      if (!v) return;
      const fill = row.querySelector(".shap-row-fill");
      const val = row.querySelector(".shap-val");
      if (fill) {
        fill.style.width = `${v.pct}%`;
        fill.style.backgroundColor = v.bad ? "#ff6574" : "";
      }
      if (val) val.textContent = v.label;
    });
  });

  drawVigilScope();

  /* --------------------------------------------------------------------------
     07. Spotlight Command Palette (⌘K / Ctrl+K)
     -------------------------------------------------------------------------- */
  const cmdkBackdrop = document.getElementById("cmdk-backdrop");
  const cmdkInput = document.getElementById("cmdk-input");
  const cmdkList = document.getElementById("cmdk-list");
  const cmdkTriggers = document.querySelectorAll("[data-open-cmdk]");

  const COMMANDS = [
    { group: "Section", title: "Jump to Proof Over Hype Hero", action: () => goto("#home") },
    { group: "Action", title: "Dive Into Opening 3D World", action: () => window.scReplayIntro?.() },
    { group: "Section", title: "Jump to About and Benchmarks", action: () => goto("#about") },
    { group: "Section", title: "Jump to Technical Arsenal", action: () => goto("#skills") },
    { group: "Section", title: "Jump to Interactive Systems Lab", action: () => goto("#architecture") },
    { group: "Section", title: "Jump to Selected Work (10 Projects)", action: () => goto("#projects") },
    { group: "Section", title: "Jump to Experience Career Ledger", action: () => goto("#experience") },
    { group: "Section", title: "Jump to Certifications and IEEE Paper", action: () => goto("#certifications") },
    { group: "Section", title: "Jump to Resume Studio", action: () => goto("#resume") },
    { group: "Lab", title: "Open FalsifySQL 5 Layer Firewall Simulator", action: () => { goto("#architecture"); activateLab("falsifysql"); } },
    { group: "Lab", title: "Open VigilRT Activation Oscilloscope", action: () => { goto("#architecture"); activateLab("vigilrt"); } },
    { group: "Lab", title: "Open StreamPulse AI PINN Telemetry Monitor", action: () => { goto("#architecture"); activateLab("streampulse"); } },
    { group: "Project", title: "Inspect VigilRT (White Box vLLM)", action: () => openTile("vigilrt") },
    { group: "Project", title: "Inspect FalsifySQL (Neurosymbolic SQL)", action: () => openTile("falsifysql") },
    { group: "Project", title: "Inspect StreamPulse AI (IIoT and PINN)", action: () => openTile("streampulse") },
    { group: "Project", title: "Inspect SGC Growth Intelligence Capstone", action: () => openTile("capstone") },
    { group: "Project", title: "Inspect Multi City Taxi Fare Prediction", action: () => openTile("taxi") },
    { group: "Project", title: "Inspect University Explorer AI Chatbot", action: () => openTile("university") },
    { group: "Palette", title: "Theme · Butter Coral (#F5E8CC / #F34E3D / #55263D)", action: () => setPalette("butter") },
    { group: "Palette", title: "Theme · Visionary (#DBF2FC / #072D59 / #FD6E88)", action: () => setPalette("visionary") },
    { group: "Palette", title: "Theme · Onyx Electric (#01010D / #6331FB / #88F9C0)", action: () => setPalette("onyx") },
    { group: "Palette", title: "Theme · Graphite Mist (#222526 / #CCDCEF / #FF6574)", action: () => setPalette("graphite") },
    { group: "Palette", title: "Theme · Oat Coffee (#E9E5D6 / #2589D8 / #FF783D)", action: () => setPalette("oat") },
    { group: "Palette", title: "Theme · Mandarin Forest (#FD550A / #015D47 / #E0F354)", action: () => setPalette("mandarin") },
    { group: "Action", title: "Copy Email · purushothaman.s@northeastern.edu", action: () => copyEmail("purushothaman.s@northeastern.edu") },
    { group: "Action", title: "Download AI and ML Engineer Resume (PDF)", action: () => window.open("Sumesh_AIML_resume.pdf", "_blank") },
    { group: "Action", title: "Download ML and Software Engineer Resume (PDF)", action: () => window.open("Sumesh_Purushothaman_MLE.pdf", "_blank") },
    { group: "Link", title: "Open GitHub Profile ↗", action: () => window.open("https://github.com/Sumesh-Chakkaravarthi", "_blank") },
    { group: "Link", title: "Open LinkedIn Profile ↗", action: () => window.open("https://www.linkedin.com/in/sumesh-chakkaravarthi-purushothaman-1236631b7/", "_blank") },
  ];

  function goto(sel) {
    document.querySelector(sel)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function openTile(key) {
    const tile = document.querySelector(`.project-tile[data-project="${key}"]`);
    tile?.click();
  }
  function setPalette(id) {
    const btn = document.querySelector(`.palette-option[data-palette="${id}"]`);
    btn?.click();
  }
  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email);
      notify(`Copied · ${email}`);
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  }

  let filteredCmds = COMMANDS;
  let selectedIdx = 0;

  function renderCmds() {
    if (!cmdkList) return;
    if (!filteredCmds.length) {
      cmdkList.innerHTML = `<li class="cmdk-empty">No matching command or destination.</li>`;
      return;
    }
    cmdkList.innerHTML = filteredCmds
      .map(
        (c, i) => `
        <li>
          <button type="button" class="cmdk-item ${i === selectedIdx ? "selected" : ""}" data-cmd-idx="${i}">
            <span class="cmdk-item-title">${c.title}</span>
            <span class="cmdk-item-group">${c.group}</span>
          </button>
        </li>
      `
      )
      .join("");
    cmdkList.querySelectorAll(".cmdk-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.cmdIdx, 10);
        closeCmdk();
        filteredCmds[idx]?.action();
      });
    });
  }

  function openCmdk() {
    if (!cmdkBackdrop) return;
    cmdkBackdrop.classList.add("open");
    cmdkBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (cmdkInput) {
      cmdkInput.value = "";
      filteredCmds = COMMANDS;
      selectedIdx = 0;
      renderCmds();
      setTimeout(() => cmdkInput.focus(), 40);
    }
  }

  function closeCmdk() {
    if (!cmdkBackdrop?.classList.contains("open")) return;
    cmdkBackdrop.classList.remove("open");
    cmdkBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  cmdkTriggers.forEach((b) => b.addEventListener("click", openCmdk));
  cmdkBackdrop?.addEventListener("click", (e) => {
    if (e.target === cmdkBackdrop) closeCmdk();
  });

  cmdkInput?.addEventListener("input", () => {
    const q = cmdkInput.value.trim().toLowerCase();
    filteredCmds = q
      ? COMMANDS.filter(
          (c) => c.title.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
        )
      : COMMANDS;
    selectedIdx = 0;
    renderCmds();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdkBackdrop?.classList.contains("open")) closeCmdk();
      else openCmdk();
      return;
    }
    if (!cmdkBackdrop?.classList.contains("open")) return;
    if (e.key === "Escape") {
      closeCmdk();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % Math.max(1, filteredCmds.length);
      renderCmds();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + filteredCmds.length) % Math.max(1, filteredCmds.length);
      renderCmds();
    } else if (e.key === "Enter" && filteredCmds[selectedIdx]) {
      e.preventDefault();
      closeCmdk();
      filteredCmds[selectedIdx].action();
    }
  });
})();
