/* ==========================================================================
   Sumesh Chakkaravarthi · 15 Second 9 Scene Swipeable Opening Brand Reel
   Plays on EVERY Refresh • Swipe / Scroll / Story Rail • Zero Session Skip
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     Hero Specialty Typewriter Rotator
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
    setTimeout(typeLoop, 600);
  } else if (cyclerEl) {
    cyclerEl.textContent = SPECIALTIES[0];
  }

  /* --------------------------------------------------------------------------
     Opening 15.0s Brand Reel Engine (9 Scenes)
     -------------------------------------------------------------------------- */
  const reel = document.getElementById("sc-reel");
  if (!reel || reducedMotion) {
    document.documentElement.classList.remove("reel-locked");
    document.body.classList.remove("reel-locked");
    reel?.classList.add("is-gone");
    window.scReplayIntro = () => {};
    return;
  }

  const scenes = Array.from(reel.querySelectorAll(".reel-scene"));
  const storyFills = Array.from(reel.querySelectorAll(".reel-story-fill"));
  const storySegs = Array.from(reel.querySelectorAll(".reel-story-seg"));
  const hudTop = document.getElementById("reel-hud-top");
  const hudBottom = document.getElementById("reel-hud-bottom");
  const sceneTag = document.getElementById("reel-scene-tag");
  const timerEl = document.getElementById("reel-timer");
  const pauseBtn = document.getElementById("reel-pause-btn");
  const skipBtn = document.getElementById("reel-skip-btn");
  const prevBtn = document.getElementById("reel-prev-btn");
  const nextBtn = document.getElementById("reel-next-btn");
  const enterBtn = document.getElementById("reel-enter-btn");
  const swipeHintText = document.getElementById("reel-swipe-hint-text");

  const s1El = document.getElementById("reel-s1");
  const s4El = document.getElementById("reel-s4");
  const beamCanvas = document.getElementById("reel-beam-canvas");
  const finaleCanvas = document.getElementById("reel-finale-canvas");
  const matrixCanvas = document.getElementById("reel-matrix-canvas");
  const chaosWord = document.getElementById("reel-chaos-word");

  // 9 Scenes spanning exactly 15.0 seconds
  const TIMELINE = [
    { start: 0.0, end: 1.8, scene: 0, label: "01 · Neural Traces & Blueprint", light: false },
    { start: 1.8, end: 3.5, scene: 0, label: "02 · Liquid Fill & Wordmark", light: false },
    { start: 3.5, end: 5.2, scene: 1, label: "03 · Application Dock & Portrait", light: false },
    { start: 5.2, end: 7.0, scene: 2, label: "04 · Structure Over Chaos", light: false },
    { start: 7.0, end: 8.8, scene: 3, label: "05 · Butter Coral Identity Deck", light: false },
    { start: 8.8, end: 10.4, scene: 4, label: "06 · Typography Specimen", light: true },
    { start: 10.4, end: 12.0, scene: 5, label: "07 · Monogram Matrix Field", light: false },
    { start: 12.0, end: 13.5, scene: 6, label: "08 · Systems Mosaic & Pass", light: false },
    { start: 13.5, end: 15.0, scene: 7, label: "09 · Swipe Up to Enter", light: false },
  ];
  const TOTAL_TIME = 15.0;

  let elapsed = 0;
  let playing = true;
  let unlocked = false;
  let activeSeg = -1;
  let lastTs = performance.now();
  let wheelCooldown = 0;
  let matrixPointer = { x: -999, y: -999, active: false };

  // Build individual scattered glyphs for Scene 04 ("unreliable")
  if (chaosWord) {
    const raw = chaosWord.textContent.trim();
    const offsets = [
      [-18, -28, -26],
      [14, 24, 18],
      [-12, 30, -16],
      [22, -20, 28],
      [-16, -34, 22],
      [18, 22, -28],
      [-24, 16, 16],
      [26, -24, -22],
      [-10, 26, 20],
      [20, -18, -14],
    ];
    chaosWord.innerHTML = raw
      .split("")
      .map((ch, i) => {
        const [x, y, r] = offsets[i % offsets.length];
        return `<span class="reel-glyph" style="--rx:${x}px;--ry:${y}px;--rr:${r}deg">${ch}</span>`;
      })
      .join("");
  }

  // Shared SC Path2D geometry
  const SC_A = "M 76 26 L 38 26 C 24 26 18 34 18 44 C 18 54 25 60 38 60 L 62 60 C 71 60 76 64 76 72";
  const SC_B = "M 24 74 L 62 74 C 76 74 82 66 82 56 C 82 46 75 40 62 40 L 38 40 C 29 40 24 36 24 28";
  const pathA = typeof Path2D !== "undefined" ? new Path2D(SC_A) : null;
  const pathB = typeof Path2D !== "undefined" ? new Path2D(SC_B) : null;

  function syncCanvas(c) {
    if (!c) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

  function polyLen(pts) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    }
    return total;
  }

  function polyAt(pts, d) {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (acc + seg >= d) {
        const u = seg ? (d - acc) / seg : 0;
        return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u];
      }
      acc += seg;
    }
    return pts[pts.length - 1];
  }

  function drawBeam(ctx, pts, progress, color, light, alpha = 1) {
    if (progress <= 0 || alpha <= 0) return;
    const total = polyLen(pts);
    const headD = progress * total;
    const tailD = Math.max(0, headD - total * 0.44);

    ctx.save();
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = `rgba(245, 232, 204, ${0.1 * alpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    const hp = polyAt(pts, headD);
    const tp = polyAt(pts, tailD);
    const grad = ctx.createLinearGradient(tp[0], tp[1], hp[0], hp[1]);
    grad.addColorStop(0, "rgba(243, 78, 61, 0)");
    grad.addColorStop(0.55, `rgba(243, 78, 61, ${0.68 * alpha})`);
    grad.addColorStop(1, `rgba(245, 232, 204, ${0.98 * alpha})`);

    ctx.beginPath();
    for (let i = 0; i <= 26; i++) {
      const [px, py] = polyAt(pts, tailD + ((headD - tailD) * i) / 26);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    const glow = ctx.createRadialGradient(hp[0], hp[1], 0, hp[0], hp[1], 22);
    glow.addColorStop(0, `rgba(245, 232, 204, ${0.96 * alpha})`);
    glow.addColorStop(0.3, `rgba(243, 78, 61, ${0.72 * alpha})`);
    glow.addColorStop(1, "rgba(243, 78, 61, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(hp[0], hp[1], 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function renderBeams(canvas, localT, ambientOnly) {
    const s = syncCanvas(canvas);
    if (!s) return;
    const { ctx, w, h } = s;
    const cx = w / 2;
    const cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    // Subtle hairline grid
    ctx.strokeStyle = "rgba(245, 232, 204, 0.04)";
    ctx.lineWidth = 1;
    const step = 56;
    for (let x = cx % step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = cy % step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const rails = [
      [[0, cy - h * 0.25], [w * 0.26, cy - h * 0.25], [w * 0.37, cy - 42], [cx - 46, cy - 42]],
      [[w, cy + h * 0.25], [w * 0.74, cy + h * 0.25], [w * 0.63, cy + 42], [cx + 46, cy + 42]],
      [[0, cy + h * 0.32], [w * 0.22, cy + h * 0.32], [w * 0.34, cy + 16], [cx - 56, cy + 16]],
      [[w, cy - h * 0.32], [w * 0.78, cy - h * 0.32], [w * 0.66, cy - 16], [cx + 56, cy - 16]],
      [[w * 0.3, 0], [w * 0.3, h * 0.19], [cx - 60, cy - 64], [cx - 10, cy - 64]],
      [[w * 0.7, h], [w * 0.7, h * 0.81], [cx + 60, cy + 64], [cx + 10, cy + 64]],
    ];

    rails.forEach((pts, i) => {
      const p = ambientOnly
        ? ((localT * 0.22 + i * 0.18) % 1)
        : Math.min(1, Math.max(0, (localT - i * 0.06) / 1.15));
      drawBeam(ctx, pts, ambientOnly ? p : 1 - Math.pow(1 - p, 3), "#F34E3D", "#F5E8CC", ambientOnly ? 0.55 : 0.95);
    });
  }

  function renderMatrix(nowSec) {
    const s = syncCanvas(matrixCanvas);
    if (!s) return;
    const { ctx, w, h } = s;
    ctx.fillStyle = "#14070e";
    ctx.fillRect(0, 0, w, h);

    const cell = w < 600 ? 52 : 68;
    const cols = Math.ceil(w / cell) + 1;
    const rows = Math.ceil(h / cell) + 1;
    const padX = (w - cols * cell) / 2 + cell / 2;
    const padY = (h - rows * cell) / 2 + cell / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = padX + c * cell;
        const y = padY + r * cell;
        const diag = 0.5 + 0.5 * Math.sin((c + r) * 0.48 - nowSec * 2.6);
        const rad = 0.5 + 0.5 * Math.sin(Math.hypot(x - w / 2, y - h / 2) * 0.018 - nowSec * 2.2);
        let boost = 0;
        if (matrixPointer.active) {
          boost = Math.max(0, 1 - Math.hypot(x - matrixPointer.x, y - matrixPointer.y) / 160);
        }
        const power = Math.min(1, diag * 0.42 + rad * 0.42 + boost * 0.95);
        const scale = cell * 0.0056 * (0.88 + power * 0.32);

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.translate(-50, -50);
        if (pathA && pathB) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.lineWidth = 8.5 + power * 3.5;
          ctx.strokeStyle = `rgba(243, 78, 61, ${0.18 + power * 0.78})`;
          ctx.stroke(pathA);
          ctx.strokeStyle = `rgba(245, 232, 204, ${0.1 + power * 0.66})`;
          ctx.stroke(pathB);
        }
        ctx.restore();
      }
    }
  }

  matrixCanvas?.addEventListener(
    "pointermove",
    (e) => {
      const r = matrixCanvas.getBoundingClientRect();
      matrixPointer.x = e.clientX - r.left;
      matrixPointer.y = e.clientY - r.top;
      matrixPointer.active = true;
    },
    { passive: true }
  );

  function updateVisualState(nowSec) {
    // Determine active segment 0..8
    let segIdx = TIMELINE.findIndex((seg) => elapsed >= seg.start && elapsed < seg.end);
    if (segIdx < 0) segIdx = TIMELINE.length - 1;
    const seg = TIMELINE[segIdx];

    // Update top story progress bars
    storyFills.forEach((fill, i) => {
      const ts = TIMELINE[i];
      let pct = 0;
      if (elapsed >= ts.end) pct = 1;
      else if (elapsed > ts.start) pct = (elapsed - ts.start) / (ts.end - ts.start);
      fill.style.transform = `scaleX(${pct.toFixed(3)})`;
    });

    // Update HUD contrast & label
    if (segIdx !== activeSeg) {
      activeSeg = segIdx;
      hudTop?.classList.toggle("is-light", seg.light);
      hudBottom?.classList.toggle("is-light", seg.light);
      if (sceneTag) sceneTag.textContent = seg.label;
      if (swipeHintText) {
        swipeHintText.textContent = segIdx === 8 ? "Swipe up to enter portfolio" : "Swipe to advance";
      }

      scenes.forEach((sc, i) => {
        sc.classList.toggle("is-active", i === seg.scene);
        sc.classList.toggle("is-past", i < seg.scene);
      });
    }

    // Scene 01 & 02 internal choreography
    if (s1El) {
      s1El.classList.toggle("phase-grid", elapsed >= 0.45 && elapsed < 2.0);
      s1El.classList.toggle("phase-fill", elapsed >= 1.85);
      s1El.classList.toggle("phase-word", elapsed >= 2.35);
    }

    // Scene 04 chaos snap
    if (s4El) {
      s4El.classList.toggle("snapped", elapsed >= 5.95);
    }

    if (timerEl) {
      timerEl.textContent = `${elapsed.toFixed(1)}s / ${TOTAL_TIME.toFixed(1)}s`;
    }

    // Canvas frames only when active
    if (seg.scene === 0) renderBeams(beamCanvas, elapsed, elapsed >= 1.8);
    if (seg.scene === 5) renderMatrix(nowSec);
    if (seg.scene === 7) renderBeams(finaleCanvas, nowSec, true);
  }

  function unlockPortfolio() {
    if (unlocked) return;
    unlocked = true;
    playing = false;
    reel.classList.add("is-unlocked");
    reel.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("reel-locked");
    document.body.classList.remove("reel-locked");
    setTimeout(() => {
      if (unlocked) reel.classList.add("is-gone");
    }, 980);
  }

  function jumpToSeg(index) {
    const clamped = Math.max(0, Math.min(TIMELINE.length - 1, index));
    elapsed = TIMELINE[clamped].start + 0.04;
    activeSeg = -1;
    updateVisualState(performance.now() / 1000);
  }

  function replayReel() {
    unlocked = false;
    elapsed = 0;
    activeSeg = -1;
    playing = true;
    if (pauseBtn) pauseBtn.textContent = "Pause";
    reel.classList.remove("is-gone", "is-unlocked");
    reel.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("reel-locked");
    document.body.classList.add("reel-locked");
    window.scrollTo({ top: 0, behavior: "instant" });
    lastTs = performance.now();
    requestAnimationFrame(loop);
  }

  function loop(now) {
    if (unlocked) return;
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (playing) {
      elapsed += dt;
      if (elapsed >= TOTAL_TIME) {
        elapsed = TOTAL_TIME;
        playing = false; // Hold crisply on Scene 09 waiting for Swipe Up / Enter!
        if (pauseBtn) pauseBtn.textContent = "Replay";
      }
    }
    updateVisualState(now / 1000);
    requestAnimationFrame(loop);
  }

  // Story bar click jumping
  storySegs.forEach((seg, i) => {
    seg.addEventListener("click", () => jumpToSeg(i));
  });

  pauseBtn?.addEventListener("click", () => {
    if (elapsed >= TOTAL_TIME) {
      elapsed = 0;
      playing = true;
      pauseBtn.textContent = "Pause";
      return;
    }
    playing = !playing;
    pauseBtn.textContent = playing ? "Pause" : "Play";
  });

  skipBtn?.addEventListener("click", unlockPortfolio);
  enterBtn?.addEventListener("click", unlockPortfolio);

  prevBtn?.addEventListener("click", () => {
    jumpToSeg(Math.max(0, activeSeg - 1));
  });

  nextBtn?.addEventListener("click", () => {
    if (activeSeg >= TIMELINE.length - 1) unlockPortfolio();
    else jumpToSeg(activeSeg + 1);
  });

  // Touch swipe (up/left advances or unlocks on finale; down/right goes back)
  let touchStartX = 0;
  let touchStartY = 0;
  reel.addEventListener(
    "touchstart",
    (e) => {
      const t = e.touches[0];
      if (!t) return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    },
    { passive: true }
  );

  reel.addEventListener(
    "touchend",
    (e) => {
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dy) > 42 && Math.abs(dy) >= Math.abs(dx)) {
        if (dy < 0) {
          // Swipe UP -> advance or unlock portfolio
          if (activeSeg >= TIMELINE.length - 1) unlockPortfolio();
          else jumpToSeg(activeSeg + 1);
        } else {
          jumpToSeg(Math.max(0, activeSeg - 1));
        }
      } else if (Math.abs(dx) > 48) {
        if (dx < 0) {
          if (activeSeg >= TIMELINE.length - 1) unlockPortfolio();
          else jumpToSeg(activeSeg + 1);
        } else {
          jumpToSeg(Math.max(0, activeSeg - 1));
        }
      }
    },
    { passive: true }
  );

  // Trackpad / mouse wheel swipe
  reel.addEventListener(
    "wheel",
    (e) => {
      if (unlocked) return;
      e.preventDefault();
      const now = performance.now();
      if (now < wheelCooldown) return;
      if (Math.abs(e.deltaY) > 22 || Math.abs(e.deltaX) > 22) {
        wheelCooldown = now + 480;
        const forward = e.deltaY > 0 || e.deltaX > 0;
        if (forward) {
          if (activeSeg >= TIMELINE.length - 1) unlockPortfolio();
          else jumpToSeg(activeSeg + 1);
        } else {
          jumpToSeg(Math.max(0, activeSeg - 1));
        }
      }
    },
    { passive: false }
  );

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (unlocked) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      if (activeSeg >= TIMELINE.length - 1) unlockPortfolio();
      else jumpToSeg(activeSeg + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      jumpToSeg(Math.max(0, activeSeg - 1));
    } else if (e.key === "Escape") {
      unlockPortfolio();
    } else if (e.key === "Enter" && activeSeg >= TIMELINE.length - 1) {
      unlockPortfolio();
    }
  });

  // Always lock & play on EVERY refresh!
  document.documentElement.classList.add("reel-locked");
  document.body.classList.add("reel-locked");
  window.scrollTo(0, 0);
  updateVisualState(performance.now() / 1000);
  requestAnimationFrame(loop);

  window.scReplayIntro = replayReel;
  document.querySelectorAll("[data-replay-intro]").forEach((el) => {
    el.addEventListener("click", replayReel);
  });
})();
