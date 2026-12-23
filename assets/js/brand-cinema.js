/* ==========================================================================
   Sumesh Chakkaravarthi · Kinetic Brand Identity & Logo Flow Engine
   6 Act Procedural Filament Cinema • Repeating SC Monogram Matrix Wave
   Scattered to Structured Manifesto • Chromatic Deck • Opening Splash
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
    notify._t = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  /* --------------------------------------------------------------------------
     Palette Color Map (Syncs Canvas Filaments, Squircle & Swatch Deck Live!)
     -------------------------------------------------------------------------- */
  const THEME_CINEMA = {
    butter: {
      bgA: "#230f1a",
      bgB: "#0e060b",
      bgC: "#070306",
      primary: "#F34E3D",
      light: "#F5E8CC",
      deep: "#55263D",
      glowRgb: "243, 78, 61",
      lightRgb: "245, 232, 204",
      swatches: [
        { name: "Butter Cream", hex: "#F5E8CC", rgb: "245, 232, 204", text: "#461D31", role: "Canvas" },
        { name: "Coral Orange", hex: "#F34E3D", rgb: "243, 78, 61", text: "#240806", role: "Signal" },
        { name: "Galactic Purple", hex: "#55263D", rgb: "85, 38, 61", text: "#F5E8CC", role: "Anchor" },
      ],
    },
    visionary: {
      bgA: "#0b2444",
      bgB: "#051428",
      bgC: "#020a16",
      primary: "#FD6E88",
      light: "#DBF2FC",
      deep: "#072D59",
      glowRgb: "253, 110, 136",
      lightRgb: "219, 242, 252",
      swatches: [
        { name: "Seal Blue", hex: "#DBF2FC", rgb: "219, 242, 252", text: "#072D59", role: "Canvas" },
        { name: "Crimson Pink", hex: "#FD6E88", rgb: "253, 110, 136", text: "#072D59", role: "Signal" },
        { name: "Navy Blue", hex: "#072D59", rgb: "7, 45, 89", text: "#DBF2FC", role: "Anchor" },
      ],
    },
    onyx: {
      bgA: "#160a3a",
      bgB: "#050412",
      bgC: "#010108",
      primary: "#88F9C0",
      light: "#F4F4FF",
      deep: "#6331FB",
      glowRgb: "99, 49, 251",
      lightRgb: "136, 249, 192",
      swatches: [
        { name: "Tropical Mint", hex: "#88F9C0", rgb: "136, 249, 192", text: "#01010D", role: "Signal" },
        { name: "Electric Indigo", hex: "#6331FB", rgb: "99, 49, 251", text: "#F5F5FF", role: "Energy" },
        { name: "Onyx Black", hex: "#01010D", rgb: "1, 1, 13", text: "#88F9C0", role: "Canvas" },
      ],
    },
    graphite: {
      bgA: "#222526",
      bgB: "#141718",
      bgC: "#0b0d0e",
      primary: "#FF6574",
      light: "#CCDCEF",
      deep: "#222526",
      glowRgb: "255, 101, 116",
      lightRgb: "204, 220, 239",
      swatches: [
        { name: "Mist Blue", hex: "#CCDCEF", rgb: "204, 220, 239", text: "#222526", role: "Canvas" },
        { name: "Coral Pink", hex: "#FF6574", rgb: "255, 101, 116", text: "#1E0A0D", role: "Signal" },
        { name: "Graphite", hex: "#222526", rgb: "34, 37, 38", text: "#CCDCEF", role: "Anchor" },
      ],
    },
    oat: {
      bgA: "#102d4c",
      bgB: "#08192c",
      bgC: "#040d18",
      primary: "#FF783D",
      light: "#E9E5D6",
      deep: "#2589D8",
      glowRgb: "255, 120, 61",
      lightRgb: "233, 229, 214",
      swatches: [
        { name: "Oat Cream", hex: "#E9E5D6", rgb: "233, 229, 214", text: "#132C48", role: "Canvas" },
        { name: "Tangerine", hex: "#FF783D", rgb: "255, 120, 61", text: "#1A0B05", role: "Signal" },
        { name: "Coffee Blue", hex: "#2589D8", rgb: "37, 137, 216", text: "#FDFBF5", role: "Anchor" },
      ],
    },
    mandarin: {
      bgA: "#014736",
      bgB: "#01281f",
      bgC: "#00140f",
      primary: "#E0F354",
      light: "#F4F2EA",
      deep: "#FD550A",
      glowRgb: "253, 85, 10",
      lightRgb: "224, 243, 84",
      swatches: [
        { name: "Crest Yellow", hex: "#E0F354", rgb: "224, 243, 84", text: "#013528", role: "Signal" },
        { name: "Mandarin", hex: "#FD550A", rgb: "253, 85, 10", text: "#230900", role: "Energy" },
        { name: "Forest Green", hex: "#015D47", rgb: "1, 93, 71", text: "#F4F2EA", role: "Anchor" },
      ],
    },
  };

  function getActiveCinemaTheme() {
    const t = document.documentElement.getAttribute("data-theme") || "butter";
    return THEME_CINEMA[t] || THEME_CINEMA.butter;
  }

  /* --------------------------------------------------------------------------
     Custom SC Interlocking Aperture Path2D (Matches SVG Brand Mark Exactly!)
     Normalized in 0..100 coordinate space
     -------------------------------------------------------------------------- */
  const SC_UPPER_D = "M 76 26 L 38 26 C 24 26 18 34 18 44 C 18 54 25 60 38 60 L 62 60 C 71 60 76 64 76 72";
  const SC_LOWER_D = "M 24 74 L 62 74 C 76 74 82 66 82 56 C 82 46 75 40 62 40 L 38 40 C 29 40 24 36 24 28";
  const scUpperPath = typeof Path2D !== "undefined" ? new Path2D(SC_UPPER_D) : null;
  const scLowerPath = typeof Path2D !== "undefined" ? new Path2D(SC_LOWER_D) : null;

  /* --------------------------------------------------------------------------
     HiDPI Canvas Resize Helper (Only Resizes When Dimensions Change)
     -------------------------------------------------------------------------- */
  function syncCanvas(canvas) {
    if (!canvas) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const tw = Math.round(r.width * dpr);
    const th = Math.round(r.height * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: r.width, h: r.height };
  }

  /* --------------------------------------------------------------------------
     01. Opening Session Splash Curtain (2.3s Skippable Flow Animation)
     -------------------------------------------------------------------------- */
  const splashEl = document.getElementById("sc-splash");
  const splashCanvas = document.getElementById("sc-splash-canvas");
  const splashSkip = document.getElementById("sc-splash-skip");
  let splashTimer = null;
  let splashRaf = 0;

  function drawSplashFilaments() {
    if (!splashCanvas || splashEl?.classList.contains("is-hidden")) return;
    const s = syncCanvas(splashCanvas);
    if (!s) return;
    const { ctx, w, h } = s;
    const pal = getActiveCinemaTheme();
    const start = drawSplashFilaments._start || (drawSplashFilaments._start = performance.now());
    const t = Math.min(1, (performance.now() - start) / 1450);

    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2 - 22;
    const rays = [
      [[0, cy - 110], [cx - 190, cy - 110], [cx - 120, cy - 40], [cx, cy - 40]],
      [[w, cy + 110], [cx + 190, cy + 110], [cx + 120, cy + 40], [cx, cy + 40]],
      [[0, cy + 150], [cx - 260, cy + 150], [cx - 140, cy + 20], [cx, cy + 20]],
      [[w, cy - 150], [cx + 260, cy - 150], [cx + 140, cy - 20], [cx, cy - 20]],
      [[cx - 90, 0], [cx - 90, cy - 160], [cx - 24, cy - 90], [cx - 24, cy]],
      [[cx + 90, h], [cx + 90, cy + 160], [cx + 24, cy + 90], [cx + 24, cy]],
    ];

    rays.forEach((pts, idx) => {
      const localT = Math.max(0, Math.min(1, (t - idx * 0.05) / 0.72));
      drawChamferedBeam(ctx, pts, localT, pal.primary, pal.light, 0.75);
    });

    if (t < 1 && !splashEl?.classList.contains("is-hidden")) {
      splashRaf = requestAnimationFrame(drawSplashFilaments);
    }
  }

  function hideSplash() {
    if (!splashEl) return;
    splashEl.classList.add("is-hidden");
    splashEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    clearTimeout(splashTimer);
    cancelAnimationFrame(splashRaf);
    try {
      sessionStorage.setItem("sc-splash-seen", "1");
    } catch (_) {}
  }

  function playSplash(force = false) {
    if (!splashEl || reducedMotion) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("sc-splash-seen") === "1";
    } catch (_) {}
    if (seen && !force) {
      splashEl.classList.add("is-hidden");
      return;
    }

    // Restart SVG animations cleanly when replaying
    if (force) {
      const svg = splashEl.querySelector(".sc-splash-svg");
      const word = splashEl.querySelector(".sc-splash-word");
      [svg, word].forEach((node) => {
        if (!node) return;
        const clone = node.cloneNode(true);
        node.parentNode?.replaceChild(clone, node);
      });
    }

    drawSplashFilaments._start = performance.now();
    splashEl.classList.remove("is-hidden");
    splashEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    cancelAnimationFrame(splashRaf);
    splashRaf = requestAnimationFrame(drawSplashFilaments);
    clearTimeout(splashTimer);
    splashTimer = setTimeout(hideSplash, 2350);
  }

  splashSkip?.addEventListener("click", hideSplash);
  if (splashEl) {
    if (!reducedMotion) playSplash(false);
    else splashEl.classList.add("is-hidden");
  }

  /* --------------------------------------------------------------------------
     02. Shared Chamfered Beam Path Renderer (Ember Head + Glowing Tail)
     -------------------------------------------------------------------------- */
  function polylineLength(pts) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    }
    return total;
  }

  function samplePolyline(pts, d) {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (acc + seg >= d) {
        const u = seg ? (d - acc) / seg : 0;
        return [
          pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u,
          pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u,
        ];
      }
      acc += seg;
    }
    return pts[pts.length - 1];
  }

  function drawChamferedBeam(ctx, pts, progress, accentHex, lightHex, alpha = 1) {
    if (progress <= 0 || alpha <= 0) return;
    const total = polylineLength(pts);
    const headDist = progress * total;
    const tailDist = Math.max(0, headDist - total * 0.42);
    const steps = 28;

    ctx.save();
    // Base faint architectural rail
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = hexToRgba(lightHex, 0.1 * alpha);
    ctx.lineWidth = 1;
    ctx.stroke();

    // Glowing trail segment
    const headPt = samplePolyline(pts, headDist);
    const tailPt = samplePolyline(pts, tailDist);
    const grad = ctx.createLinearGradient(tailPt[0], tailPt[1], headPt[0], headPt[1]);
    grad.addColorStop(0, hexToRgba(accentHex, 0));
    grad.addColorStop(0.6, hexToRgba(accentHex, 0.58 * alpha));
    grad.addColorStop(1, hexToRgba(lightHex, 0.96 * alpha));

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const dist = tailDist + ((headDist - tailDist) * i) / steps;
      const [px, py] = samplePolyline(pts, dist);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.1;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Radiant ember spark head
    const rGlow = 18;
    const sg = ctx.createRadialGradient(headPt[0], headPt[1], 0, headPt[0], headPt[1], rGlow);
    sg.addColorStop(0, hexToRgba(lightHex, 0.95 * alpha));
    sg.addColorStop(0.28, hexToRgba(accentHex, 0.72 * alpha));
    sg.addColorStop(1, hexToRgba(accentHex, 0));
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(headPt[0], headPt[1], rGlow, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function hexToRgba(hex, a) {
    const clean = (hex || "#F34E3D").replace("#", "");
    const n = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  /* --------------------------------------------------------------------------
     03. Hero Specialty Typewriter Rotator
     -------------------------------------------------------------------------- */
  const cyclerEl = document.getElementById("hero-role-cycler-text");
  const SPECIALTIES = [
    "Zero Fork vLLM Runtime Control Planes",
    "Neurosymbolic SQL Verification Gateways",
    "Physics Informed IIoT Telemetry Engines",
    "Full Stack Python and Cloud Systems",
  ];

  if (cyclerEl && !reducedMotion) {
    let sIdx = 0;
    let cIdx = 0;
    let deleting = false;

    function typeLoop() {
      const word = SPECIALTIES[sIdx];
      if (!deleting) {
        cIdx += 1;
        cyclerEl.textContent = word.slice(0, cIdx);
        if (cIdx >= word.length) {
          deleting = true;
          setTimeout(typeLoop, 1850);
          return;
        }
        setTimeout(typeLoop, 36);
      } else {
        cIdx -= 1;
        cyclerEl.textContent = word.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          sIdx = (sIdx + 1) % SPECIALTIES.length;
          setTimeout(typeLoop, 280);
          return;
        }
        setTimeout(typeLoop, 20);
      }
    }
    setTimeout(typeLoop, 900);
  } else if (cyclerEl) {
    cyclerEl.textContent = SPECIALTIES[0];
  }

  /* --------------------------------------------------------------------------
     04. 6 Act Procedural Brand Identity Cinema Stage
     -------------------------------------------------------------------------- */
  const cinemaViewport = document.getElementById("cinema-viewport");
  const cinemaCanvas = document.getElementById("cinema-canvas");
  const cinemaStage = document.getElementById("cinema-stage");
  const cinemaMarkWrap = document.getElementById("cinema-mark-wrap");
  const cinemaWordmark = document.getElementById("cinema-wordmark");
  const cinemaGuides = document.getElementById("cinema-blueprint-guides");
  const cinemaNodes = document.getElementById("cinema-nodes");
  const cinemaTraceA = document.getElementById("cinema-trace-a");
  const cinemaTraceB = document.getElementById("cinema-trace-b");
  const cinemaFillA = document.getElementById("cinema-fill-a");
  const cinemaFillB = document.getElementById("cinema-fill-b");
  const cinemaActCaption = document.getElementById("cinema-act-caption");
  const cinemaTime = document.getElementById("cinema-time");
  const cinemaScrubber = document.getElementById("cinema-scrubber");
  const cinemaPlayBtn = document.getElementById("cinema-play-btn");
  const cinemaReplayBtn = document.getElementById("cinema-replay-btn");
  const cinemaIntroBtn = document.getElementById("cinema-intro-btn");
  const actPills = document.querySelectorAll(".cinema-act-pills .act-pill");
  const cinemaGradStop1 = document.getElementById("cinema-grad-s1");
  const cinemaGradStop2 = document.getElementById("cinema-grad-s2");
  const cinemaGradStop3 = document.getElementById("cinema-grad-s3");
  const cinemaShell = document.getElementById("cinema-squircle-shell");
  const cinemaWordEm = document.getElementById("cinema-word-em");

  const TOTAL_DUR = 9.0; // seconds
  const ACTS = [
    { start: 0.0, end: 1.8, name: "01 · Neural Traces", desc: "Luminous chamfered filaments converge on the emblem origin" },
    { start: 1.8, end: 3.4, name: "02 · Blueprint Grid", desc: "Vector anchor nodes lock the interlocking SC aperture geometry" },
    { start: 3.4, end: 5.0, name: "03 · Liquid Fill", desc: "Chromatic palette gradient floods both control loop ribbons" },
    { start: 5.0, end: 6.6, name: "04 · Wordmark Lockup", desc: "Emblem glides cleanly as the custom wordmark emerges" },
    { start: 6.6, end: 8.0, name: "05 · Squircle Morph", desc: "Spatial glass icon forms with live specular light reflection" },
    { start: 8.0, end: 9.0, name: "06 · Living Crest", desc: "Ambient orbiting filaments respond smoothly to cursor motion" },
  ];

  let cinemaT = 0;
  let cinemaPlaying = !reducedMotion;
  let lastFrameTs = performance.now();
  let pointerX = 0.5;
  let pointerY = 0.5;

  function applyCinemaPalette() {
    const pal = getActiveCinemaTheme();
    if (cinemaStage) {
      cinemaStage.style.background = `radial-gradient(circle at 50% 45%, ${pal.bgA} 0%, ${pal.bgB} 58%, ${pal.bgC} 100%)`;
    }
    if (cinemaGradStop1) cinemaGradStop1.setAttribute("stop-color", pal.light);
    if (cinemaGradStop2) cinemaGradStop2.setAttribute("stop-color", pal.primary);
    if (cinemaGradStop3) cinemaGradStop3.setAttribute("stop-color", pal.deep);
    if (cinemaShell) {
      cinemaShell.style.background = `linear-gradient(145deg, ${pal.primary} 0%, ${pal.deep} 100%)`;
      cinemaShell.style.boxShadow = `0 24px 60px -16px rgba(${pal.glowRgb}, 0.52), 0 0 0 1px rgba(${pal.lightRgb}, 0.28) inset`;
    }
    if (cinemaWordEm) cinemaWordEm.style.color = pal.primary;
    // Update OS dock centerpiece icon dynamically too
    const osSc = document.getElementById("os-icon-sc");
    if (osSc) {
      osSc.style.background = `linear-gradient(145deg, ${pal.primary} 0%, ${pal.deep} 100%)`;
      osSc.style.boxShadow = `0 16px 36px -10px rgba(${pal.glowRgb}, 0.62), 0 0 0 1px rgba(${pal.lightRgb}, 0.35) inset`;
    }
    const activeInk = pal.swatches.find((s) => s.hex.toLowerCase() === pal.primary.toLowerCase())?.text || "#180806";
    document.querySelectorAll(".cinema-act-pills .act-pill.active").forEach((p) => {
      p.style.background = pal.primary;
      p.style.borderColor = pal.primary;
      p.style.color = activeInk;
    });
    document.querySelectorAll("[data-matrix-mode]").forEach((p) => {
      const isOn = p.classList.contains("active");
      p.style.background = isOn ? pal.primary : "";
      p.style.borderColor = isOn ? pal.primary : "";
      p.style.color = isOn ? activeInk : "";
    });
    renderChromaticDeck(pal);
  }

  function updateCinemaDOM(t) {
    // 1. Trace stroke draw (1.2s -> 3.3s)
    const drawP = clamp01((t - 1.2) / 1.9);
    const easedDraw = easeOutCubic(drawP);
    const dashLen = 300;
    if (cinemaTraceA) cinemaTraceA.style.strokeDashoffset = String((1 - easedDraw) * dashLen);
    if (cinemaTraceB) cinemaTraceB.style.strokeDashoffset = String((1 - clamp01((t - 1.45) / 1.9)) * dashLen);

    // 2. Blueprint guides & vector nodes visible in Act 2 -> fade softly in Act 3/4
    const showGuides = t >= 1.65 && t < 5.2;
    const showNodes = t >= 1.8 && t < 4.9;
    cinemaGuides?.classList.toggle("is-visible", showGuides);
    cinemaNodes?.classList.toggle("is-visible", showNodes);

    // 3. Liquid gradient solid fill (3.3s -> 4.9s)
    const fillP = easeOutCubic(clamp01((t - 3.3) / 1.2));
    if (cinemaFillA) {
      cinemaFillA.style.opacity = String(fillP);
      cinemaFillA.style.transform = `scale(${0.94 + fillP * 0.06})`;
    }
    if (cinemaFillB) {
      cinemaFillB.style.opacity = String(easeOutCubic(clamp01((t - 3.55) / 1.2)));
      cinemaFillB.style.transform = `scale(${0.94 + easeOutCubic(clamp01((t - 3.55) / 1.2)) * 0.06})`;
    }

    // 4. Wordmark slides out (4.9s -> 6.6s) and remains in Act 6
    const showWord = (t >= 4.95 && t < 6.65) || t >= 8.0;
    cinemaWordmark?.classList.toggle("is-visible", showWord);

    // 5. Squircle morph (6.6s -> 8.0s)
    const showSquircle = t >= 6.6 && t < 8.05;
    cinemaMarkWrap?.classList.toggle("is-squircle", showSquircle);

    // Subtle wireframe fade when filled
    const wireAlpha = t < 3.4 ? 1 : Math.max(0.18, 1 - clamp01((t - 3.4) / 1.2) * 0.82);
    if (cinemaTraceA) cinemaTraceA.style.opacity = String(wireAlpha);
    if (cinemaTraceB) cinemaTraceB.style.opacity = String(wireAlpha);

    // Update Act caption & pill state
    let actIdx = ACTS.findIndex((a) => t >= a.start && t < a.end);
    if (actIdx < 0) actIdx = ACTS.length - 1;
    const act = ACTS[actIdx];
    const pal = getActiveCinemaTheme();
    actPills.forEach((p, i) => {
      const isAct = i === actIdx;
      p.classList.toggle("active", isAct);
      p.style.background = isAct ? pal.primary : "";
      p.style.borderColor = isAct ? pal.primary : "";
    });
    if (cinemaActCaption) {
      cinemaActCaption.innerHTML = `<b style="color:${pal.primary}">${act.name}</b><span>${act.desc}</span>`;
    }
    if (cinemaScrubber) cinemaScrubber.value = t.toFixed(2);
    if (cinemaTime) cinemaTime.textContent = `${t.toFixed(1)}s / ${TOTAL_DUR.toFixed(1)}s`;
  }

  function renderCinemaCanvas(t, nowSec) {
    if (!cinemaCanvas) return;
    const s = syncCanvas(cinemaCanvas);
    if (!s) return;
    const { ctx, w, h } = s;
    const pal = getActiveCinemaTheme();
    const cx = w / 2;
    const cy = h / 2;

    ctx.clearRect(0, 0, w, h);

    // Subtle radial architectural grid background
    ctx.save();
    ctx.strokeStyle = hexToRgba(pal.light, 0.045);
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = (cx % step); x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = (cy % step); y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();

    // Soft ambient cursor aura
    const gx = pointerX * w;
    const gy = pointerY * h;
    const aura = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(w, h) * 0.45);
    aura.addColorStop(0, `rgba(${pal.glowRgb}, 0.14)`);
    aura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // Multi-branch chamfered convergence rails (Act 1 -> persistent faint architectural frame!)
    const rails = [
      [[0, cy - h * 0.28], [w * 0.24, cy - h * 0.28], [w * 0.36, cy - 36], [cx - 48, cy - 36]],
      [[w, cy + h * 0.28], [w * 0.76, cy + h * 0.28], [w * 0.64, cy + 36], [cx + 48, cy + 36]],
      [[0, cy + h * 0.36], [w * 0.2, cy + h * 0.36], [w * 0.33, cy + 16], [cx - 60, cy + 16]],
      [[w, cy - h * 0.36], [w * 0.8, cy - h * 0.36], [w * 0.67, cy - 16], [cx + 60, cy - 16]],
      [[w * 0.32, 0], [w * 0.32, h * 0.2], [cx - 56, cy - 56], [cx - 12, cy - 56]],
      [[w * 0.68, h], [w * 0.68, h * 0.8], [cx + 56, cy + 56], [cx + 12, cy + 56]],
    ];

    const beamAlpha = t < 2.5 ? 1 : Math.max(0.24, 1 - (t - 2.5) * 0.18);
    rails.forEach((pts, i) => {
      let prog;
      if (t < 2.2) {
        prog = easeOutCubic(clamp01((t - i * 0.08) / 1.45));
      } else {
        // Gentle repeating ambient telemetry pulses along rails in later acts
        prog = ((nowSec * 0.22 + i * 0.17) % 1);
      }
      drawChamferedBeam(ctx, pts, prog, pal.primary, pal.light, t < 2.2 ? 0.95 : beamAlpha);
    });

    // Orbiting spark constellation around center lockup in Acts 3 to 6
    if (t >= 3.2) {
      const orbitFade = clamp01((t - 3.2) / 0.8);
      const orbitR = Math.min(w, h) * 0.34;
      for (let k = 0; k < 3; k++) {
        const ang = nowSec * (0.65 + k * 0.18) + k * 2.09;
        const ox = cx + Math.cos(ang) * orbitR;
        const oy = cy + Math.sin(ang) * orbitR * 0.56;
        const sg = ctx.createRadialGradient(ox, oy, 0, ox, oy, 14);
        sg.addColorStop(0, `rgba(${pal.lightRgb}, ${0.85 * orbitFade})`);
        sg.addColorStop(0.35, `rgba(${pal.glowRgb}, ${0.5 * orbitFade})`);
        sg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(ox, oy, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function tickCinema(now) {
    const dt = Math.min(0.05, (now - lastFrameTs) / 1000);
    lastFrameTs = now;
    if (cinemaPlaying) {
      cinemaT = (cinemaT + dt) % TOTAL_DUR;
    }
    updateCinemaDOM(cinemaT);
    renderCinemaCanvas(cinemaT, now / 1000);
    if (!reducedMotion) requestAnimationFrame(tickCinema);
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }
  function easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
  }

  // Controls
  cinemaPlayBtn?.addEventListener("click", () => {
    cinemaPlaying = !cinemaPlaying;
    cinemaPlayBtn.textContent = cinemaPlaying ? "⏸ Pause" : "▶ Play";
  });

  cinemaReplayBtn?.addEventListener("click", () => {
    cinemaT = 0;
    cinemaPlaying = true;
    if (cinemaPlayBtn) cinemaPlayBtn.textContent = "⏸ Pause";
  });

  cinemaIntroBtn?.addEventListener("click", () => playSplash(true));

  cinemaScrubber?.addEventListener("input", () => {
    cinemaT = parseFloat(cinemaScrubber.value) || 0;
    cinemaPlaying = false;
    if (cinemaPlayBtn) cinemaPlayBtn.textContent = "▶ Play";
    updateCinemaDOM(cinemaT);
    renderCinemaCanvas(cinemaT, performance.now() / 1000);
  });

  actPills.forEach((pill, i) => {
    pill.addEventListener("click", () => {
      cinemaT = ACTS[i].start + 0.55;
      updateCinemaDOM(cinemaT);
      renderCinemaCanvas(cinemaT, performance.now() / 1000);
    });
  });

  if (cinemaViewport && finePointer) {
    cinemaViewport.addEventListener(
      "pointermove",
      (e) => {
        const r = cinemaViewport.getBoundingClientRect();
        pointerX = clamp01((e.clientX - r.left) / r.width);
        pointerY = clamp01((e.clientY - r.top) / r.height);
        cinemaMarkWrap?.style.setProperty("--lx", `${(pointerX * 100).toFixed(1)}%`);
        cinemaMarkWrap?.style.setProperty("--ly", `${(pointerY * 100).toFixed(1)}%`);
      },
      { passive: true }
    );
  }

  applyCinemaPalette();
  if (reducedMotion) {
    cinemaT = 8.4;
    updateCinemaDOM(cinemaT);
    renderCinemaCanvas(cinemaT, 0);
  } else {
    requestAnimationFrame(tickCinema);
  }

  /* --------------------------------------------------------------------------
     05. Kinetic Scattered to Structured Typography Manifesto
     -------------------------------------------------------------------------- */
  const manifesto = document.getElementById("kinetic-manifesto");
  const chaosWord = document.getElementById("chaos-word");
  const toggleChaosBtn = document.getElementById("toggle-chaos-btn");
  const CHAOS_OFFSETS = [
    [-14, -18, -22],
    [10, 14, 16],
    [-8, 22, -12],
    [18, -14, 24],
    [-12, -26, 18],
    [14, 16, -26],
    [-18, 10, 14],
    [22, -20, -18],
    [-6, 18, 20],
    [16, -12, -14],
  ];

  if (chaosWord) {
    const word = chaosWord.textContent.trim();
    chaosWord.innerHTML = word
      .split("")
      .map((ch, i) => {
        const [x, y, r] = CHAOS_OFFSETS[i % CHAOS_OFFSETS.length];
        return `<span class="chaos-glyph" style="--cx:${x}px;--cy:${y}px;--cr:${r}deg">${ch}</span>`;
      })
      .join("");
  }

  function setChaos(isChaotic) {
    manifesto?.classList.toggle("is-chaotic", isChaotic);
    if (toggleChaosBtn) {
      toggleChaosBtn.textContent = isChaotic ? "Snap to Control" : "Preview Drift";
    }
  }

  toggleChaosBtn?.addEventListener("click", () => {
    const currently = manifesto?.classList.contains("is-chaotic");
    setChaos(!currently);
  });

  if (manifesto && "IntersectionObserver" in window && !reducedMotion) {
    setChaos(true);
    const mo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setChaos(false), 550);
            mo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    mo.observe(manifesto);
  }

  /* --------------------------------------------------------------------------
     06. Interactive Repeating SC Monogram Matrix Wave (Video 16.6s)
     -------------------------------------------------------------------------- */
  const matrixCanvas = document.getElementById("matrix-canvas");
  const matrixModeBtns = document.querySelectorAll("[data-matrix-mode]");
  let matrixMode = "radial"; // radial | diagonal | flow
  let matrixMouse = { x: -999, y: -999, active: false };
  let matrixTime = 0;

  matrixModeBtns.forEach((b) => {
    b.addEventListener("click", () => {
      matrixMode = b.dataset.matrixMode;
      const pal = getActiveCinemaTheme();
      const activeInk = pal.swatches.find((s) => s.hex.toLowerCase() === pal.primary.toLowerCase())?.text || "#180806";
      matrixModeBtns.forEach((x) => {
        const isOn = x === b;
        x.classList.toggle("active", isOn);
        x.style.background = isOn ? pal.primary : "";
        x.style.borderColor = isOn ? pal.primary : "";
        x.style.color = isOn ? activeInk : "";
      });
    });
  });

  if (matrixCanvas) {
    matrixCanvas.addEventListener(
      "pointermove",
      (e) => {
        const r = matrixCanvas.getBoundingClientRect();
        matrixMouse.x = e.clientX - r.left;
        matrixMouse.y = e.clientY - r.top;
        matrixMouse.active = true;
      },
      { passive: true }
    );
    matrixCanvas.addEventListener("pointerleave", () => {
      matrixMouse.active = false;
    });
  }

  function drawMatrix() {
    if (!matrixCanvas) return;
    const s = syncCanvas(matrixCanvas);
    if (!s) return;
    const { ctx, w, h } = s;
    const pal = getActiveCinemaTheme();

    ctx.fillStyle = pal.bgB;
    ctx.fillRect(0, 0, w, h);

    const cell = w < 600 ? 44 : 54;
    const cols = Math.floor(w / cell);
    const rows = Math.floor(h / cell);
    const padX = (w - cols * cell) / 2 + cell / 2;
    const padY = (h - rows * cell) / 2 + cell / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = padX + c * cell;
        const y = padY + r * cell;

        // Ambient wave energy 0..1
        let energy = 0;
        if (matrixMode === "radial") {
          const dx = x - w / 2;
          const dy = y - h / 2;
          const dist = Math.hypot(dx, dy);
          energy = 0.5 + 0.5 * Math.sin(dist * 0.025 - matrixTime * 2.2);
        } else if (matrixMode === "diagonal") {
          energy = 0.5 + 0.5 * Math.sin((c + r) * 0.52 - matrixTime * 2.4);
        } else {
          energy = 0.5 + 0.5 * Math.sin(c * 0.65 + Math.cos(r * 0.6 + matrixTime * 1.4) * 2.2);
        }

        // Magnetic pointer spotlight
        let boost = 0;
        let angle = 0;
        if (matrixMouse.active) {
          const md = Math.hypot(x - matrixMouse.x, y - matrixMouse.y);
          boost = Math.max(0, 1 - md / 140);
          if (matrixMode === "flow") {
            angle = Math.atan2(y - matrixMouse.y, x - matrixMouse.x) * 0.32 * boost;
          }
        }

        const power = Math.min(1, energy * 0.58 + boost * 0.95);
        const scale = (cell * 0.0056) * (0.86 + power * 0.34);

        ctx.save();
        ctx.translate(x, y);
        if (angle) ctx.rotate(angle);
        ctx.scale(scale, scale);
        ctx.translate(-50, -50);

        if (scUpperPath && scLowerPath) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.lineWidth = 8.5 + power * 3.5;

          const strokeA = boost > 0.25 ? pal.primary : hexToRgba(pal.primary, 0.16 + power * 0.72);
          const strokeB = boost > 0.25 ? pal.light : hexToRgba(pal.light, 0.1 + power * 0.58);

          ctx.strokeStyle = strokeA;
          ctx.stroke(scUpperPath);
          ctx.strokeStyle = strokeB;
          ctx.stroke(scLowerPath);
        }
        ctx.restore();
      }
    }

    if (!reducedMotion) {
      matrixTime += 0.025;
      requestAnimationFrame(drawMatrix);
    }
  }
  if (matrixCanvas) drawMatrix();

  /* --------------------------------------------------------------------------
     07. Live Expandable Chromatic Swatch Deck (Synced to Active Palette!)
     -------------------------------------------------------------------------- */
  function renderChromaticDeck(pal) {
    const deck = document.getElementById("chromatic-deck");
    if (!deck) return;
    deck.innerHTML = pal.swatches
      .map(
        (sw, i) => `
        <button type="button" class="chroma-card ${i === 1 ? "active" : ""}" style="background:${sw.hex}; color:${sw.text};" data-copy-swatch="${sw.hex}">
          <span class="chroma-meta-tag">${sw.role}</span>
          <div>
            <strong>${sw.name}</strong>
            <span>${sw.hex} · RGB ${sw.rgb}</span>
          </div>
        </button>
      `
      )
      .join("");

    deck.querySelectorAll(".chroma-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        deck.querySelectorAll(".chroma-card").forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
      });
      card.addEventListener("click", async () => {
        const hex = card.dataset.copySwatch;
        try {
          await navigator.clipboard.writeText(hex);
          notify(`Copied brand swatch · ${hex}`);
        } catch (_) {
          notify(`Swatch: ${hex}`);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     08. Executive Identity Pass 3D Pointer Tilt
     -------------------------------------------------------------------------- */
  const idPass = document.getElementById("id-pass");
  if (idPass && finePointer && !reducedMotion) {
    idPass.addEventListener("pointermove", (e) => {
      const r = idPass.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      idPass.style.transform = `perspective(900px) rotateX(${(-py * 12).toFixed(1)}deg) rotateY(${(px * 14).toFixed(1)}deg) translateY(-4px)`;
    });
    idPass.addEventListener("pointerleave", () => {
      idPass.style.transform = "";
    });
  }

  /* React to live palette switches immediately */
  new MutationObserver(applyCinemaPalette).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  window.addEventListener(
    "resize",
    () => {
      if (cinemaCanvas) renderCinemaCanvas(cinemaT, performance.now() / 1000);
      if (matrixCanvas && reducedMotion) drawMatrix();
    },
    { passive: true }
  );

  // Expose Replay Intro globally for ⌘K Command Palette
  window.scReplayIntro = () => playSplash(true);
})();
