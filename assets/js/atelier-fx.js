/* ==========================================================================
   Sumesh Chakkaravarthi · Atelier FX Interactive Engine
   Magnetic Cursor Lens • Chapter Depth Dial • Neural Ribbon Dividers
   Interactive Skill Synergy Constellation Graph • Velocity Marquee • Ripples
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* --------------------------------------------------------------------------
     01. Helper Utilities
     -------------------------------------------------------------------------- */
  function readCssVar(name, fallback) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  }

  function parseHex(str, fallback = "#F34E3D") {
    const raw = (str || fallback).trim();
    if (raw.startsWith("#")) {
      const c = raw.slice(1);
      const n = parseInt(c.length === 3 ? c.replace(/(.)/g, "$1$1") : c, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    const m = raw.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    return m ? [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)] : parseHex(fallback);
  }

  function syncCanvas(c) {
    if (!c) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const r = c.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const tw = Math.round(r.width * dpr);
    const th = Math.round(r.height * dpr);
    if (c.width !== tw || c.height !== th) {
      c.width = tw;
      c.height = th;
    }
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: r.width, h: r.height };
  }

  /* Cache theme RGB values once — update only on palette switch (zero per-frame getComputedStyle!) */
  const themeColors = {
    accent: [243, 78, 61],
    accent2: [85, 38, 61],
    ink: [70, 29, 49],
    darkAccent: [245, 232, 204],
    darkAccent2: [243, 78, 61],
  };

  function refreshThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    themeColors.accent = parseHex(cs.getPropertyValue("--accent").trim(), "#F34E3D");
    themeColors.accent2 = parseHex(cs.getPropertyValue("--accent-2").trim(), "#55263D");
    themeColors.ink = parseHex(cs.getPropertyValue("--ink").trim(), "#461D31");
    themeColors.darkAccent = parseHex(cs.getPropertyValue("--dark-accent").trim(), "#F5E8CC");
    themeColors.darkAccent2 = parseHex(cs.getPropertyValue("--dark-accent-2").trim(), "#F34E3D");
    if (typeof window.__scRedrawStatic === "function") window.__scRedrawStatic();
  }
  refreshThemeColors();
  new MutationObserver(refreshThemeColors).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  function isDiveActive() {
    return document.documentElement.classList.contains("dive-active");
  }

  function observeVisibility(el, onChange) {
    if (!el) return () => false;
    let vis = false;
    if (typeof IntersectionObserver !== "undefined") {
      const io = new IntersectionObserver(
        (entries) => {
          vis = entries[0]?.isIntersecting || false;
          if (vis && onChange) onChange();
        },
        { rootMargin: "120px 0px" }
      );
      io.observe(el);
    } else {
      vis = true;
    }
    return () => vis;
  }

  /* --------------------------------------------------------------------------
     02. Hero Specialty Typewriter Rotator
     -------------------------------------------------------------------------- */
  const cyclerEl = document.getElementById("hero-role-cycler-text");
  const SPECIALTIES = [
    "Data, AI & ML Engineer · M.S. Applied Machine Intelligence",
    "Zero Fork vLLM Control Planes & CUDA Optimization",
    "Neurosymbolic SQL Verification & Causal Inference",
    "Physics Informed IIoT Telemetry & Full Stack Python",
  ];

  if (cyclerEl && !reducedMotion) {
    let si = 0;
    let ci = 0;
    let del = false;
    const typeStep = () => {
      const target = SPECIALTIES[si];
      if (!del) {
        ci += 1;
        cyclerEl.textContent = target.slice(0, ci);
        if (ci >= target.length) {
          del = true;
          setTimeout(typeStep, 1950);
          return;
        }
        setTimeout(typeStep, 34);
      } else {
        ci -= 1;
        cyclerEl.textContent = target.slice(0, ci);
        if (ci <= 0) {
          del = false;
          si = (si + 1) % SPECIALTIES.length;
          setTimeout(typeStep, 260);
          return;
        }
        setTimeout(typeStep, 18);
      }
    };
    setTimeout(typeStep, 800);
  } else if (cyclerEl) {
    cyclerEl.textContent = SPECIALTIES[0];
  }

  /* --------------------------------------------------------------------------
     03. Magnetic Cursor Lens (Desktop Fine Pointer Only)
     -------------------------------------------------------------------------- */
  const cursorEl = document.getElementById("atelier-cursor");
  const cursorLabel = document.getElementById("atelier-cursor-label");

  if (cursorEl && finePointer && !reducedMotion) {
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let cursorRaf = 0;

    function tickCursor() {
      cursorRaf = 0;
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - cx) > 0.25 || Math.abs(ty - cy) > 0.25) {
        cursorRaf = requestAnimationFrame(tickCursor);
      }
    }

    function wakeCursor() {
      if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursor);
    }

    document.addEventListener(
      "pointermove",
      (e) => {
        if (isDiveActive()) {
          cursorEl.classList.remove("is-visible");
          return;
        }
        tx = e.clientX;
        ty = e.clientY;
        if (cx < -50) { cx = tx; cy = ty; }
        cursorEl.classList.add("is-visible");
        wakeCursor();
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      cursorEl.classList.remove("is-visible");
    });

    const LABEL_TARGETS = [
      { sel: ".project-tile", label: "OPEN" },
      { sel: ".resume-preview", label: "PDF" },
      { sel: "[data-copy-email]", label: "COPY" },
      { sel: "[data-replay-intro]", label: "DIVE" },
      { sel: ".studio-trigger-subtle", label: "COLOR" },
    ];

    document.addEventListener("pointerover", (e) => {
      if (isDiveActive()) return;
      let matched = null;
      for (const item of LABEL_TARGETS) {
        if (e.target.closest(item.sel)) {
          matched = item.label;
          break;
        }
      }
      if (matched) {
        cursorEl.classList.add("is-labeled");
        cursorEl.classList.remove("is-compact");
        if (cursorLabel) cursorLabel.textContent = matched;
      } else if (e.target.closest("a, button, .arsenal-card, .lab-chip, .lab-tab, .impact-tab, .track-pill")) {
        cursorEl.classList.remove("is-labeled");
        cursorEl.classList.add("is-compact");
      } else {
        cursorEl.classList.remove("is-labeled", "is-compact");
      }
    });
  }

  /* --------------------------------------------------------------------------
     04. Right-Edge Chapter Depth Dial
     -------------------------------------------------------------------------- */
  const dialEl = document.getElementById("depth-dial");
  const dialFill = document.getElementById("depth-dial-fill");
  const dialPct = document.getElementById("depth-dial-pct");
  const dialChapter = document.getElementById("depth-dial-chapter");
  const dialDots = Array.from(document.querySelectorAll(".depth-dial-dot"));

  const CHAPTERS = [
    { id: "home", name: "HOME" },
    { id: "about", name: "STORY" },
    { id: "skills", name: "STACK" },
    { id: "architecture", name: "LAB" },
    { id: "projects", name: "WORK" },
    { id: "experience", name: "PATH" },
    { id: "certifications", name: "PROOF" },
    { id: "resume", name: "DOCS" },
  ];

  dialDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetId = dot.getAttribute("data-target");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      }
    });
  });

  function updateDepthDial() {
    if (!dialEl) return;
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, y / max));
    dialEl.classList.toggle("is-visible", y > 220 && !document.documentElement.classList.contains("dive-active"));
    if (dialFill) dialFill.style.transform = `scaleY(${pct.toFixed(3)})`;
    if (dialPct) dialPct.textContent = `${Math.round(pct * 100)}%`;

    let chName = "HOME";
    let chId = "home";
    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
        chName = ch.name;
        chId = ch.id;
      }
    }
    if (dialChapter) dialChapter.textContent = chName;
    dialDots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.getAttribute("data-target") === chId);
    });
  }

  let scrollTicking = false;
  function onScrollUpdate() {
    scrollTicking = false;
    updateDepthDial();
    if (typeof window.__scUpdateParallax === "function") window.__scUpdateParallax();
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(onScrollUpdate);
      }
    },
    { passive: true }
  );
  window.addEventListener("sc-dive-complete", updateDepthDial);
  updateDepthDial();

  /* --------------------------------------------------------------------------
     05. Neural Ribbon Divider Canvases (Visibility-Gated, Cached Colors)
     -------------------------------------------------------------------------- */
  const dividerCanvases = Array.from(document.querySelectorAll(".neural-divider-canvas"));
  const divVisible = dividerCanvases.map((c) => observeVisibility(c, wakeDividers));
  let divTime = 0;
  let divRaf = 0;

  function wakeDividers() {
    if (!reducedMotion && !divRaf && !isDiveActive()) {
      divRaf = requestAnimationFrame(drawDividers);
    }
  }

  function drawDividers() {
    divRaf = 0;
    if (!dividerCanvases.length || document.hidden || isDiveActive()) return;

    const accentRgb = themeColors.accent;
    const inkRgb = themeColors.ink;
    let anyVisible = false;

    dividerCanvases.forEach((canvas, idx) => {
      if (!divVisible[idx]()) return;
      anyVisible = true;
      const s = syncCanvas(canvas);
      if (!s) return;
      const { ctx, w, h } = s;
      const onDark = canvas.dataset.dark === "true";
      ctx.clearRect(0, 0, w, h);

      const lineCount = 4;
      for (let l = 0; l < lineCount; l++) {
        ctx.beginPath();
        const amp = (h * 0.16) * (0.6 + l * 0.18);
        const freq = 0.008 + l * 0.0022;
        const speed = divTime * (0.9 + l * 0.25) + idx * 1.4;
        for (let x = 0; x <= w; x += 12) {
          const env = Math.sin((x / w) * Math.PI);
          const y = h / 2 + Math.sin(x * freq + speed + l * 0.9) * amp * (0.4 + env * 0.7);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = l === 0 ? 0.55 : 0.14 + (lineCount - l) * 0.05;
        const c = l === 0 ? accentRgb : onDark ? [245, 232, 204] : inkRgb;
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
        ctx.lineWidth = l === 0 ? 1.8 : 1;
        ctx.stroke();

        if (l === 0) {
          const bx = ((divTime * 0.12 + idx * 0.37) % 1) * w;
          const benv = Math.sin((bx / w) * Math.PI);
          const by = h / 2 + Math.sin(bx * freq + speed) * amp * (0.4 + benv * 0.7);
          ctx.fillStyle = `rgba(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]},0.28)`;
          ctx.beginPath();
          ctx.arc(bx, by, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]},0.92)`;
          ctx.beginPath();
          ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    if (!reducedMotion && anyVisible) {
      divTime += 0.018;
      divRaf = requestAnimationFrame(drawDividers);
    }
  }

  if (dividerCanvases.length) {
    if (reducedMotion) drawDividers();
    else window.addEventListener("sc-dive-complete", wakeDividers);
  }

  /* --------------------------------------------------------------------------
     06. Interactive Skill Synergy Constellation Graph (#constellation-canvas)
     -------------------------------------------------------------------------- */
  const graphCanvas = document.getElementById("constellation-canvas");
  const graphTooltip = document.getElementById("constellation-tooltip");

  const GRAPH_NODES = [
    // Domains (Left Ring)
    { id: "llm", label: "LLM & vLLM", kind: "domain", rx: 0.18, ry: 0.25, info: "Zero fork plugins, QLoRA GRPO, XGrammar, SLERP steering" },
    { id: "data", label: "Data & Causal", kind: "domain", rx: 0.16, ry: 0.56, info: "DoWhy AIPW, EconML, MAPIE conformal, PELT regimes" },
    { id: "iot", label: "PINNs & IoT", kind: "domain", rx: 0.23, ry: 0.80, info: "Nernstian bounds, RS485, Modbus RTU, Redpanda Kafka" },
    { id: "cloud", label: "Cloud & MLOps", kind: "domain", rx: 0.50, ry: 0.16, info: "AWS, Docker, Kubernetes, OpenShift, MLflow, CI" },
    { id: "bi", label: "BI & Analytics", kind: "domain", rx: 0.50, ry: 0.84, info: "Tableau, Power BI, ggplot2, geospatial clustering" },
    // Shipped Systems (Right Ring)
    { id: "vigil", label: "VigilRT", kind: "project", rx: 0.78, ry: 0.20, info: "1.000 AUROC · 16,000× mem ↓ · 12.71 GB VRAM @ 32K FP8" },
    { id: "falsify", label: "FalsifySQL", kind: "project", rx: 0.84, ry: 0.42, info: "100.0% BTR · 0.0% FSR · 8.59 ms P50 on 260 tasks" },
    { id: "stream", label: "StreamPulse AI", kind: "project", rx: 0.82, ry: 0.65, info: "5,240 pkts/s · 2.1 ms P50 · 0.00% loss · 45 day RUL" },
    { id: "witech", label: "2Witech PFAS", kind: "project", rx: 0.64, ry: 0.74, info: "Sole engineer · 3 instruments · 100% validation reliability" },
    { id: "sgc", label: "SGC Capstone", kind: "project", rx: 0.72, ry: 0.86, info: "5,000+ records · 200+ accounts · 40% effort reduced" },
    { id: "uni", label: "Univ Explorer", kind: "project", rx: 0.64, ry: 0.28, info: "7,000+ institutions · PGVector · 40% latency ↓" },
    { id: "pop", label: "Power of Patients", kind: "project", rx: 0.37, ry: 0.52, info: "Sickle Cell ML · SHAP KPIs · 40% faster MLflow cycles" },
  ];

  const GRAPH_EDGES = [
    ["llm", "vigil"], ["llm", "falsify"], ["llm", "uni"], ["llm", "stream"],
    ["data", "falsify"], ["data", "pop"], ["data", "sgc"], ["data", "stream"],
    ["iot", "stream"], ["iot", "witech"],
    ["cloud", "vigil"], ["cloud", "falsify"], ["cloud", "uni"], ["cloud", "pop"], ["cloud", "stream"],
    ["bi", "sgc"], ["bi", "witech"], ["bi", "pop"],
    ["witech", "stream"], ["vigil", "falsify"],
  ];

  let hoveredNodeId = null;
  let graphT = 0;

  if (graphCanvas) {
    const nodePos = () => {
      const r = graphCanvas.getBoundingClientRect();
      return GRAPH_NODES.map((n, i) => ({
        ...n,
        x: n.rx * r.width + Math.sin(graphT * 0.9 + i * 1.1) * 5,
        y: n.ry * r.height + Math.cos(graphT * 0.8 + i * 1.3) * 4,
      }));
    };

    graphCanvas.addEventListener("pointermove", (e) => {
      const r = graphCanvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      const pts = nodePos();
      let best = null;
      let bestD = 42;
      pts.forEach((p) => {
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < bestD) { bestD = d; best = p; }
      });
      hoveredNodeId = best ? best.id : null;
      if (graphTooltip) {
        if (best) {
          graphTooltip.innerHTML = `<b>${best.label}</b><span>${best.info}</span>`;
        } else {
          graphTooltip.innerHTML = `<b>Hover any node</b><span>Explore how engineering domains wire directly into shipped systems</span>`;
        }
      }
    });

    graphCanvas.addEventListener("pointerleave", () => {
      hoveredNodeId = null;
      if (graphTooltip) {
        graphTooltip.innerHTML = `<b>Hover any node</b><span>Explore how engineering domains wire directly into shipped systems</span>`;
      }
    });

    let graphRaf = 0;
    const isGraphVis = observeVisibility(graphCanvas, () => {
      if (!reducedMotion && !graphRaf && !isDiveActive()) graphRaf = requestAnimationFrame(drawGraph);
    });

    function drawGraph() {
      graphRaf = 0;
      if (document.hidden || isDiveActive() || !isGraphVis()) return;
      const s = syncCanvas(graphCanvas);
      if (s) {
        const { ctx, w, h } = s;
        ctx.clearRect(0, 0, w, h);

        const accentRgb = themeColors.darkAccent2;
        const lightRgb = themeColors.darkAccent;
        const pts = nodePos();
        const map = Object.fromEntries(pts.map((p) => [p.id, p]));

        // Delicate background grid
        ctx.strokeStyle = "rgba(255,255,255,0.035)";
        ctx.lineWidth = 1;
        for (let x = 40; x < w; x += 64) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 32; y < h; y += 64) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        // Connected highlight lookup
        const connected = new Set();
        if (hoveredNodeId) {
          connected.add(hoveredNodeId);
          GRAPH_EDGES.forEach(([a, b]) => {
            if (a === hoveredNodeId) connected.add(b);
            if (b === hoveredNodeId) connected.add(a);
          });
        }

        // Draw curved edges + signal pulses
        GRAPH_EDGES.forEach(([a, b], idx) => {
          const pa = map[a];
          const pb = map[b];
          if (!pa || !pb) return;
          const hot = hoveredNodeId && (a === hoveredNodeId || b === hoveredNodeId);
          const dim = hoveredNodeId && !hot;
          const mx = (pa.x + pb.x) / 2;
          const my = (pa.y + pb.y) / 2 + (idx % 2 === 0 ? -18 : 18);

          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.quadraticCurveTo(mx, my, pb.x, pb.y);
          ctx.strokeStyle = hot
            ? `rgba(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]},0.86)`
            : `rgba(${lightRgb[0]},${lightRgb[1]},${lightRgb[2]},${dim ? 0.05 : 0.18})`;
          ctx.lineWidth = hot ? 2.1 : 1;
          ctx.stroke();

          if (hot || idx % 3 === 0) {
            const t = (graphT * 0.24 + idx * 0.17) % 1;
            const inv = 1 - t;
            const bx = inv * inv * pa.x + 2 * inv * t * mx + t * t * pb.x;
            const by = inv * inv * pa.y + 2 * inv * t * my + t * t * pb.y;
            ctx.fillStyle = `rgba(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]},${hot ? 1 : 0.72})`;
            ctx.beginPath();
            ctx.arc(bx, by, hot ? 3.2 : 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Draw nodes + labels (fast soft halo circle, no per-frame gradient alloc!)
        pts.forEach((p) => {
          const isHot = hoveredNodeId === p.id;
          const isConn = connected.has(p.id);
          const isDim = hoveredNodeId && !isConn;
          const isDomain = p.kind === "domain";
          const r = isDomain ? (isHot ? 11 : 8) : (isHot ? 9.5 : 6.5);
          const col = isDomain ? accentRgb : lightRgb;

          ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${isDim ? 0.04 : isHot ? 0.28 : 0.14})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${isDim ? 0.22 : 1})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = `${isHot || isDomain ? "700" : "600"} ${w < 540 ? 9 : 11}px "JetBrains Mono", monospace`;
          ctx.textAlign = "center";
          ctx.fillStyle = `rgba(245,238,228,${isDim ? 0.25 : 0.92})`;
          ctx.fillText(p.label, p.x, p.y - r - 8);
        });
      }
      if (!reducedMotion) {
        graphT += 0.016;
        graphRaf = requestAnimationFrame(drawGraph);
      }
    }

    if (reducedMotion) drawGraph();
    else {
      window.addEventListener("sc-dive-complete", () => {
        if (isGraphVis() && !graphRaf) graphRaf = requestAnimationFrame(drawGraph);
      });
    }
  }

  /* --------------------------------------------------------------------------
     07. Smooth Constant-Velocity Marquee (Removed scroll jerk mutation)
     -------------------------------------------------------------------------- */

  /* --------------------------------------------------------------------------
     08. Tactile Click Ripples on Primary Interactive Buttons
     -------------------------------------------------------------------------- */
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".btn, .filter-pill, .lab-tab, .impact-tab, .track-pill");
    if (!target || reducedMotion) return;
    const r = target.getBoundingClientRect();
    const rip = document.createElement("span");
    rip.className = "atelier-ripple";
    const size = Math.max(r.width, r.height);
    rip.style.width = rip.style.height = `${size}px`;
    rip.style.left = `${e.clientX - r.left - size / 2}px`;
    rip.style.top = `${e.clientY - r.top - size / 2}px`;
    target.appendChild(rip);
    setTimeout(() => rip.remove(), 620);
  });

  /* --------------------------------------------------------------------------
     09. Ambient Telemetry Mesh Canvas Behind Technical Arsenal (#arsenal-bg-canvas)
     -------------------------------------------------------------------------- */
  const arsenalCanvas = document.getElementById("arsenal-bg-canvas");
  if (arsenalCanvas && !reducedMotion) {
    let meshT = 0;
    let mxNorm = 0.5;
    let myNorm = 0.5;
    const skillsSection = document.getElementById("skills");

    skillsSection?.addEventListener(
      "pointermove",
      (e) => {
        const r = skillsSection.getBoundingClientRect();
        if (!r.width || !r.height) return;
        mxNorm = (e.clientX - r.left) / r.width;
        myNorm = (e.clientY - r.top) / r.height;
      },
      { passive: true }
    );

    const meshPts = [];
    for (let i = 0; i < 42; i++) {
      meshPts.push({
        x: ((i * 37) % 100) / 100,
        y: ((i * 61 + 17) % 100) / 100,
        phase: i * 0.72,
        speed: 0.4 + (i % 5) * 0.14,
      });
    }

    let meshRaf = 0;
    const isMeshVis = observeVisibility(arsenalCanvas, () => {
      if (!meshRaf && !isDiveActive()) meshRaf = requestAnimationFrame(drawArsenalMesh);
    });

    function drawArsenalMesh() {
      meshRaf = 0;
      if (document.hidden || isDiveActive() || !isMeshVis()) return;
      const s = syncCanvas(arsenalCanvas);
      if (s) {
        const { ctx, w, h } = s;
        ctx.clearRect(0, 0, w, h);
        const accent = themeColors.darkAccent2;
        const light = themeColors.darkAccent;
        const activePts = meshPts.map((p) => ({
          x: p.x * w + Math.sin(meshT * p.speed + p.phase) * 18 + (mxNorm - 0.5) * 28,
          y: p.y * h + Math.cos(meshT * p.speed * 0.8 + p.phase) * 16 + (myNorm - 0.5) * 22,
        }));

        ctx.lineWidth = 0.8;
        ctx.strokeStyle = `rgba(${light[0]},${light[1]},${light[2]},0.1)`;
        ctx.beginPath();
        for (let i = 0; i < activePts.length; i++) {
          for (let j = i + 1; j < activePts.length; j++) {
            const dx = activePts[i].x - activePts[j].x;
            const dy = activePts[i].y - activePts[j].y;
            if (dx * dx + dy * dy < 25600) {
              ctx.moveTo(activePts[i].x, activePts[i].y);
              ctx.lineTo(activePts[j].x, activePts[j].y);
            }
          }
        }
        ctx.stroke();

        const px = mxNorm * w;
        const py = myNorm * h;
        activePts.forEach((pt, idx) => {
          const near = Math.hypot(pt.x - px, pt.y - py) < 190;
          ctx.fillStyle = near
            ? `rgba(${accent[0]},${accent[1]},${accent[2]},0.75)`
            : `rgba(${light[0]},${light[1]},${light[2]},0.22)`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, near ? 2.8 : idx % 4 === 0 ? 2.1 : 1.4, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      meshT += 0.015;
      meshRaf = requestAnimationFrame(drawArsenalMesh);
    }
    window.addEventListener("sc-dive-complete", () => {
      if (isMeshVis() && !meshRaf) meshRaf = requestAnimationFrame(drawArsenalMesh);
    });
  }

  /* --------------------------------------------------------------------------
     10. Live Benchmark Micro Sparkline Canvases (.benchmark-spark)
     -------------------------------------------------------------------------- */
  const sparkCanvases = Array.from(document.querySelectorAll(".benchmark-spark"));
  if (sparkCanvases.length && !reducedMotion) {
    let spT = 0;
    let spRaf = 0;
    const isSparkVis = observeVisibility(sparkCanvases[0].parentElement, () => {
      if (!spRaf && !isDiveActive()) spRaf = requestAnimationFrame(drawSparks);
    });
    const SPARK_SEEDS = [
      [0.42, 0.35, 0.32, 0.28, 0.24, 0.22, 0.25, 0.2, 0.19, 0.21, 0.18],
      [0.62, 0.72, 0.82, 0.89, 0.94, 0.97, 0.99, 1.0, 1.0, 1.0, 1.0],
      [0.24, 0.38, 0.56, 0.71, 0.83, 0.91, 0.88, 0.95, 0.97, 0.93, 0.99],
      [0.12, 0.36, 0.54, 0.72, 0.84, 0.94, 0.98, 1.0, 1.0, 1.0, 1.0],
    ];

    function drawSparks() {
      spRaf = 0;
      if (document.hidden || isDiveActive() || !isSparkVis()) return;
      const accent = themeColors.accent;
      sparkCanvases.forEach((canvas, idx) => {
        const s = syncCanvas(canvas);
        if (!s) return;
        const { ctx, w, h } = s;
        ctx.clearRect(0, 0, w, h);

        const base = SPARK_SEEDS[idx % SPARK_SEEDS.length];
        const pts = [];
        for (let i = 0; i < base.length; i++) {
          const u = i / (base.length - 1);
          const ripple = Math.sin(spT * 1.4 + i * 0.9 + idx * 1.7) * 0.05;
          const val = Math.min(0.95, Math.max(0.08, base[i] + ripple));
          pts.push([u * w, h - val * (h * 0.78) - 4]);
        }

        ctx.beginPath();
        ctx.moveTo(0, h);
        pts.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},0.14)`;
        ctx.fill();

        ctx.beginPath();
        pts.forEach(([x, y], i) => {
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},0.78)`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const last = pts[pts.length - 1];
        ctx.fillStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},0.95)`;
        ctx.beginPath();
        ctx.arc(last[0] - 2, last[1], 2.6, 0, Math.PI * 2);
        ctx.fill();
      });
      spT += 0.025;
      spRaf = requestAnimationFrame(drawSparks);
    }
    window.addEventListener("sc-dive-complete", () => {
      if (isSparkVis() && !spRaf) spRaf = requestAnimationFrame(drawSparks);
    });
  }

  /* --------------------------------------------------------------------------
     11. Interactive Flagship Engineering Radar Matrix (#impact-matrix)
     -------------------------------------------------------------------------- */
  const radarCanvas = document.getElementById("radar-canvas");
  const impactTabs = Array.from(document.querySelectorAll(".impact-tab"));
  const impactTag = document.getElementById("impact-system-tag");
  const impactTitle = document.getElementById("impact-title");
  const impactSummary = document.getElementById("impact-summary");
  const impactBarsEl = document.getElementById("impact-bars");
  const impactLegend = document.getElementById("impact-legend");

  const RADAR_AXES = [
    "Verification",
    "Latency",
    "Throughput",
    "Safety",
    "Scale",
    "Autonomy",
  ];

  const MATRIX_DATA = {
    falsifysql: {
      tag: "Neurosymbolic MCP Control Plane",
      title: "FalsifySQL · Zero Silent Failures",
      summary:
        "Intercepts AI generated SQL across five deterministic gates, repairing 1:N fan outs, snapshot overcounts, partial period skew, and confounded causal claims before results ever reach analysts.",
      scores: [100, 96, 86, 98, 92, 94],
      bars: [
        { label: "SilentSQL Business Truth Rate", val: "100.0%", pct: 100 },
        { label: "False Success Rate Reduction", val: "0.0% FSR", pct: 100 },
        { label: "MCP Gateway Median Latency", val: "8.59 ms", pct: 95 },
        { label: "Adversarial Evaluation Tasks", val: "260 Tasks", pct: 89 },
      ],
      colorKey: "accent",
    },
    vigilrt: {
      tag: "Zero Fork vLLM Runtime Steering",
      title: "VigilRT · White Box LLM Safety",
      summary:
        "Inspects live Qwen3 8B activations directly inside a single 24 GB GPU footprint using linear paged K cache scoring, Fisher LDA probes, conformal e processes, and branchless SLERP steering.",
      scores: [99, 94, 92, 100, 95, 90],
      bars: [
        { label: "Diagonal Fisher LDA AUROC", val: "1.000", pct: 100 },
        { label: "16K Attention RAM Reduction", val: "16,000× ↓", pct: 99 },
        { label: "SLERP Norm Drift Cap", val: "9.54e⁻⁷", pct: 97 },
        { label: "Automated CI Test Pass Rate", val: "18 / 18", pct: 100 },
      ],
      colorKey: "accent2",
    },
    streampulse: {
      tag: "Physics Informed IIoT Telemetry",
      title: "StreamPulse AI · Industrial Edge SLA",
      summary:
        "Unites Redpanda Kafka streaming, TimescaleDB storage, SQLite offline buffering, electrochemical PINN bounds, TreeSHAP attribution, and 45 day remaining useful life twins.",
      scores: [94, 98, 100, 96, 97, 92],
      bars: [
        { label: "Verified Peak Telemetry Rate", val: "5,240 / s", pct: 100 },
        { label: "Streaming Pipeline Median Latency", val: "2.1 ms", pct: 98 },
        { label: "Packet Loss Under Locust Load", val: "0.00%", pct: 100 },
        { label: "FastAPI Service Surface", val: "18 Routes", pct: 86 },
      ],
      colorKey: "accent",
    },
    witech: {
      tag: "SBIR & ARPA E CleanTech Hardware",
      title: "2Witech · Automated PFAS Lab Station",
      summary:
        "Served as sole software engineer coordinating three physical analytical instruments with offline HIL simulation, CRC16 Modbus RTU decoding, and stoichiometric safety interlocks.",
      scores: [96, 86, 80, 100, 88, 95],
      bars: [
        { label: "Validation Run Reliability", val: "100%", pct: 100 },
        { label: "Orchestrated Lab Instruments", val: "3 Units", pct: 90 },
        { label: "Cross Port Leakage Failures", val: "0 Events", pct: 100 },
        { label: "Operating System Coverage", val: "Win + Mac", pct: 94 },
      ],
      colorKey: "accent2",
    },
  };

  if (radarCanvas && impactTabs.length) {
    let activeKey = "falsifysql";
    let displayScores = MATRIX_DATA.falsifysql.scores.slice();
    let targetScores = displayScores.slice();

    const updateMatrixText = (key) => {
      if (key === "compare") {
        if (impactTag) impactTag.textContent = "Side By Side Systems Comparison";
        if (impactTitle) impactTitle.textContent = "Four Flagship Systems Overlaid";
        if (impactSummary) {
          impactSummary.textContent =
            "Every flagship system spans distinct engineering constraints, combining white box safety verification, low latency runtime control, high throughput telemetry, and deterministic hardware reliability.";
        }
        if (impactBarsEl) {
          impactBarsEl.innerHTML = [
            { label: "FalsifySQL · Truth Rate", val: "100.0%", pct: 100 },
            { label: "VigilRT · Fisher AUROC", val: "1.000", pct: 100 },
            { label: "StreamPulse · Peak Load", val: "5,240 / s", pct: 98 },
            { label: "2Witech · Run Reliability", val: "100%", pct: 100 },
          ]
            .map(
              (b) => `
            <div class="impact-bar-row">
              <div class="impact-bar-meta"><span>${b.label}</span><strong>${b.val}</strong></div>
              <div class="impact-bar-track"><div class="impact-bar-fill" style="width:${b.pct}%"></div></div>
            </div>`
            )
            .join("");
        }
        if (impactLegend) {
          impactLegend.innerHTML =
            `<span><i style="background:var(--accent)"></i>FalsifySQL</span>` +
            `<span><i style="background:var(--accent-2)"></i>VigilRT</span>` +
            `<span><i style="background:var(--ink)"></i>StreamPulse</span>`;
        }
        return;
      }

      const d = MATRIX_DATA[key];
      if (!d) return;
      targetScores = d.scores.slice();
      if (impactTag) impactTag.textContent = d.tag;
      if (impactTitle) impactTitle.textContent = d.title;
      if (impactSummary) impactSummary.textContent = d.summary;
      if (impactBarsEl) {
        impactBarsEl.innerHTML = d.bars
          .map(
            (b) => `
          <div class="impact-bar-row">
            <div class="impact-bar-meta"><span>${b.label}</span><strong>${b.val}</strong></div>
            <div class="impact-bar-track"><div class="impact-bar-fill" data-target-w="${b.pct}" style="width:0%"></div></div>
          </div>`
          )
          .join("");
        requestAnimationFrame(() => {
          impactBarsEl.querySelectorAll(".impact-bar-fill").forEach((bar) => {
            bar.style.width = `${bar.getAttribute("data-target-w")}%`;
          });
        });
      }
      if (impactLegend) {
        impactLegend.innerHTML = `<span><i style="background:var(--accent)"></i>${d.title.split(" · ")[0]} Profile</span>`;
      }
    };

    const drawRadarPolygon = (ctx, cx, cy, maxR, vals, strokeRgb, fillAlpha, lineW) => {
      const n = RADAR_AXES.length;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
        const r = (vals[i] / 100) * maxR;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(${strokeRgb[0]},${strokeRgb[1]},${strokeRgb[2]},${fillAlpha})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${strokeRgb[0]},${strokeRgb[1]},${strokeRgb[2]},0.92)`;
      ctx.lineWidth = lineW;
      ctx.stroke();

      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
        const r = (vals[i] / 100) * maxR;
        ctx.fillStyle = `rgba(${strokeRgb[0]},${strokeRgb[1]},${strokeRgb[2]},1)`;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let radarRaf = 0;
    function wakeRadar() {
      if (!radarRaf) radarRaf = requestAnimationFrame(renderRadar);
    }

    function renderRadar() {
      radarRaf = 0;
      const rect = radarCanvas.getBoundingClientRect();
      let stillMoving = false;
      if (rect.width > 0 && rect.height > 0) {
        const s = syncCanvas(radarCanvas);
        if (s) {
          const { ctx, w, h } = s;
          ctx.clearRect(0, 0, w, h);

          const accentRgb = themeColors.accent;
          const accent2Rgb = themeColors.accent2;
          const inkRgb = themeColors.ink;
          const cx = w / 2;
          const cy = h / 2;
          const maxR = Math.min(w, h) * (w < 360 ? 0.24 : 0.27);
          const n = RADAR_AXES.length;

          for (let ring = 1; ring <= 4; ring++) {
            const rr = (ring / 4) * maxR;
            ctx.beginPath();
            for (let i = 0; i < n; i++) {
              const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
              const x = cx + Math.cos(a) * rr;
              const y = cy + Math.sin(a) * rr;
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.strokeStyle = `rgba(${inkRgb[0]},${inkRgb[1]},${inkRgb[2]},${ring === 4 ? 0.24 : 0.1})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          ctx.font = `700 ${w < 360 ? 9 : 10.5}px "JetBrains Mono", monospace`;
          for (let i = 0; i < n; i++) {
            const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
            const ex = cx + Math.cos(a) * maxR;
            const ey = cy + Math.sin(a) * maxR;
            ctx.strokeStyle = `rgba(${inkRgb[0]},${inkRgb[1]},${inkRgb[2]},0.14)`;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(ex, ey);
            ctx.stroke();

            const cosA = Math.cos(a);
            const sinA = Math.sin(a);
            const pad = w < 360 ? 12 : 16;
            let lx = cx + cosA * (maxR + pad);
            let ly = cy + sinA * (maxR + (Math.abs(sinA) > 0.8 ? pad + 2 : pad * 0.7));
            lx = Math.max(8, Math.min(w - 8, lx));
            ly = Math.max(12, Math.min(h - 12, ly));
            ctx.textAlign = cosA > 0.25 ? "left" : cosA < -0.25 ? "right" : "center";
            ctx.textBaseline = sinA > 0.6 ? "top" : sinA < -0.6 ? "bottom" : "middle";
            ctx.fillStyle = `rgba(${inkRgb[0]},${inkRgb[1]},${inkRgb[2]},0.86)`;
            ctx.fillText(RADAR_AXES[i], lx, ly);
          }

          if (activeKey === "compare") {
            drawRadarPolygon(ctx, cx, cy, maxR, MATRIX_DATA.streampulse.scores, inkRgb, 0.1, 1.8);
            drawRadarPolygon(ctx, cx, cy, maxR, MATRIX_DATA.vigilrt.scores, accent2Rgb, 0.14, 2.0);
            drawRadarPolygon(ctx, cx, cy, maxR, MATRIX_DATA.falsifysql.scores, accentRgb, 0.16, 2.3);
          } else {
            for (let i = 0; i < n; i++) {
              const delta = targetScores[i] - displayScores[i];
              if (Math.abs(delta) > 0.08) {
                displayScores[i] += delta * (reducedMotion ? 1 : 0.18);
                stillMoving = true;
              } else {
                displayScores[i] = targetScores[i];
              }
            }
            const polyCol = activeKey === "vigilrt" || activeKey === "witech" ? accent2Rgb : accentRgb;
            drawRadarPolygon(ctx, cx, cy, maxR, displayScores, polyCol, 0.2, 2.4);
          }
        }
      }
      if (!reducedMotion && stillMoving) wakeRadar();
    }

    impactTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-matrix");
        if (!key) return;
        activeKey = key;
        impactTabs.forEach((t) => t.classList.toggle("active", t === tab));
        updateMatrixText(key);
        wakeRadar();
      });
    });

    window.__scRedrawStatic = () => wakeRadar();
    window.addEventListener("resize", wakeRadar, { passive: true });
    updateMatrixText(activeKey);
    renderRadar();
  }

  /* --------------------------------------------------------------------------
     12. Interactive Resume Role Track Switcher (#resume-tracks)
     -------------------------------------------------------------------------- */
  const trackPills = Array.from(document.querySelectorAll(".track-pill"));
  const trackGrid = document.getElementById("track-grid");

  const TRACK_HIGHLIGHTS = {
    all: [
      { kicker: "AI & LLM Control", title: "VigilRT & FalsifySQL", text: "Zero fork vLLM activation steering achieving 1.000 AUROC plus deterministic SQL verification hitting 100.0% Business Truth Rate." },
      { kicker: "Production Systems", title: "2Witech PFAS Station", text: "Sole software engineer orchestrating three lab instruments with offline HIL simulation, CRC16 Modbus decoding, and 100% run reliability." },
      { kicker: "Streaming & Data", title: "StreamPulse AI & SGC", text: "5,240 packets per second Kafka telemetry with zero loss alongside an executive PostgreSQL dashboard cutting prep work by 40%." },
    ],
    llm: [
      { kicker: "Runtime Steering", title: "VigilRT Control Plane", text: "Linear paged K cache scoring reduces 16K attention RAM 16,000× from 64 GB to 4 MB while running Qwen3 8B inside one 24 GB GPU." },
      { kicker: "Agent Verification", title: "FalsifySQL MCP Firewall", text: "Five layer neurosymbolic guardrails with QLoRA GRPO tuning and XGrammar constraints catching every silent SQL trap in 8.59 ms median." },
      { kicker: "Hybrid Retrieval", title: "University Explorer AI", text: "LangChain semantic routing across more than 7,000 federal IPEDS institutions cutting multi query latency by 40% on OpenShift." },
    ],
    ml: [
      { kicker: "Clinical ML", title: "Power of Patients", text: "Fused longitudinal Sickle Cell logs with seven day rolling NOAA exposures, SHAP attribution, and MLflow pipelines running 40% faster." },
      { kicker: "Regression Scale", title: "Multi City Taxi Fare", text: "Modeled four million urban trips across five US cities using leak free geospatial corridors and XGBoost achieving R² of 0.996." },
      { kicker: "Time Series & Risk", title: "Forecasting & Fraud", text: "Delivered Medicare prescription ARIMA demand forecasts under 8% MAPE and SMOTE balanced fraud detection at 92% accuracy." },
    ],
    infra: [
      { kicker: "Telemetry Mesh", title: "StreamPulse AI Platform", text: "Redpanda Kafka ingestion, 18 FastAPI endpoints, WebSocket streaming, TimescaleDB, and SQLite buffering tested under Locust load." },
      { kicker: "Protocol Engineering", title: "RS485 & Modbus RTU", text: "Reverse engineered raw ASAIR serial frames with CRC16 validation, thread safe decoding, and cross platform standalone installers." },
      { kicker: "Cloud Resilience", title: "Docker, K8s & CI", text: "Automated deployment pipelines across AWS, Kubernetes, Red Hat OpenShift, Prometheus monitoring, and 18 of 18 VigilRT CI checks." },
    ],
  };

  if (trackPills.length && trackGrid) {
    const renderTrack = (key) => {
      const cards = TRACK_HIGHLIGHTS[key] || TRACK_HIGHLIGHTS.all;
      trackGrid.innerHTML = cards
        .map(
          (c) => `
        <article class="track-card">
          <div class="track-card-kicker">${c.kicker}</div>
          <h4>${c.title}</h4>
          <p>${c.text}</p>
        </article>`
        )
        .join("");
    };
    trackPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const key = pill.getAttribute("data-track") || "all";
        trackPills.forEach((p) => p.classList.toggle("active", p === pill));
        renderTrack(key);
      });
    });
    renderTrack("all");
  }

  /* --------------------------------------------------------------------------
     13. Fine-Pointer 3D Perspective Card Tilt + Specular Sheen
     -------------------------------------------------------------------------- */
  if (finePointer && !reducedMotion) {
    const tiltEls = document.querySelectorAll(".project-tile, .edu-card, .cert-card, .resume-card");
    tiltEls.forEach((el) => {
      el.classList.add("tilt-surface");
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 5.2;
        const ry = (px - 0.5) * 6.0;
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        el.style.setProperty("--tilt-mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--tilt-my", `${(py * 100).toFixed(1)}%`);
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     14. Subtle Scroll-Linked Parallax on Hero Portrait & Dark Band Title
     -------------------------------------------------------------------------- */
  if (!reducedMotion) {
    const heroArt = document.querySelector(".hero-art-layer");
    const monTitle = document.querySelector(".monumental-title");
    window.__scUpdateParallax = () => {
      if (isDiveActive()) return;
      const y = window.scrollY;
      if (heroArt && y < window.innerHeight * 1.4) {
        heroArt.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
      }
      if (monTitle) {
        const rect = monTitle.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top - window.innerHeight * 0.5) * -0.04;
          monTitle.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }
    };
  }
})();
