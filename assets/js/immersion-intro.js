/* ==========================================================================
   Sumesh Chakkaravarthi · Immersive 3D World Dive Procedural Graphics Engine
   Zero Dependencies • 60fps Dual HiDPI Canvas • Spring Camera Z Flythrough
   6 Seamless Living Dimensions:
     0.00 -> 0.18 : Filament Threshold & Blueprint Construction
     0.18 -> 0.36 : Optical Warp Portal & Chromatic Ring Tunnel
     0.36 -> 0.54 : 3D Attention Graph & Synaptic Packet Field
     0.54 -> 0.72 : Harmonic Wave Ribbon Ocean & Telemetry Mesh
     0.72 -> 0.88 : Infinite SC Monogram Vortex & Project Constellation
     0.88 -> 1.00 : Horizon Lockup & Liquid Iris Breach into Portfolio
   Zero slide chrome. Plays fresh on EVERY reload.
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const worldEl = document.getElementById("dive-world");

  if (!worldEl || reducedMotion) {
    document.documentElement.classList.remove("dive-active");
    document.body.classList.remove("dive-active");
    worldEl?.classList.add("is-gone");
    window.scReplayIntro = () => {};
    return;
  }

  /* --------------------------------------------------------------------------
     01. Math Utilities, Easing Library & Deterministic Seeded Noise
     -------------------------------------------------------------------------- */
  const TAU = Math.PI * 2;
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0 || 1e-6));
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

  function bandWeight(depth, start, end, fade = 0.08) {
    const enter = smoothstep(start - fade, start + fade, depth);
    const exit = 1 - smoothstep(end - fade, end + fade, depth);
    return clamp01(enter * exit);
  }

  function createRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function hexToRgb(hex) {
    const c = hex.replace("#", "");
    const n = parseInt(c.length === 3 ? c.replace(/(.)/g, "$1$1") : c, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgba(rgb, a) {
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${clamp01(a).toFixed(3)})`;
  }

  function mixRgb(a, b, t) {
    return [
      Math.round(lerp(a[0], b[0], t)),
      Math.round(lerp(a[1], b[1], t)),
      Math.round(lerp(a[2], b[2], t)),
    ];
  }

  /* --------------------------------------------------------------------------
     02. Palette Colors (Syncs Automatically with Portfolio Butter Coral Base)
     -------------------------------------------------------------------------- */
  const DIVE_PALETTES = {
    butter: {
      cream: hexToRgb("#F5E8CC"),
      coral: hexToRgb("#F34E3D"),
      coralBright: hexToRgb("#FF7C6B"),
      plum: hexToRgb("#55263D"),
      plumLight: hexToRgb("#A3476E"),
      gold: hexToRgb("#F0C27B"),
      bgCore: "#180811",
      bgMid: "#0b0307",
    },
    visionary: {
      cream: hexToRgb("#DBF2FC"),
      coral: hexToRgb("#FD6E88"),
      coralBright: hexToRgb("#FF99AC"),
      plum: hexToRgb("#072D59"),
      plumLight: hexToRgb("#1C5FA6"),
      gold: hexToRgb("#9EE6FF"),
      bgCore: "#081c36",
      bgMid: "#030c18",
    },
    onyx: {
      cream: hexToRgb("#F4F4FF"),
      coral: hexToRgb("#88F9C0"),
      coralBright: hexToRgb("#BCFFDD"),
      plum: hexToRgb("#6331FB"),
      plumLight: hexToRgb("#8D67FF"),
      gold: hexToRgb("#7DF3FF"),
      bgCore: "#100830",
      bgMid: "#02010c",
    },
    graphite: {
      cream: hexToRgb("#CCDCEF"),
      coral: hexToRgb("#FF6574"),
      coralBright: hexToRgb("#FF949F"),
      plum: hexToRgb("#222526"),
      plumLight: hexToRgb("#5A6873"),
      gold: hexToRgb("#E2ECF7"),
      bgCore: "#191c1e",
      bgMid: "#0b0d0e",
    },
    oat: {
      cream: hexToRgb("#E9E5D6"),
      coral: hexToRgb("#FF783D"),
      coralBright: hexToRgb("#FFA075"),
      plum: hexToRgb("#2589D8"),
      plumLight: hexToRgb("#5AAEF0"),
      gold: hexToRgb("#F5E2AE"),
      bgCore: "#0e2238",
      bgMid: "#060e18",
    },
    mandarin: {
      cream: hexToRgb("#F4F2EA"),
      coral: hexToRgb("#E0F354"),
      coralBright: hexToRgb("#EEFF85"),
      plum: hexToRgb("#015D47"),
      plumLight: hexToRgb("#FD550A"),
      gold: hexToRgb("#FD550A"),
      bgCore: "#013a2c",
      bgMid: "#011812",
    },
  };

  function currentPal() {
    const id = document.documentElement.getAttribute("data-theme") || "butter";
    return DIVE_PALETTES[id] || DIVE_PALETTES.butter;
  }

  /* --------------------------------------------------------------------------
     03. DOM References
     -------------------------------------------------------------------------- */
  const canvasBase = document.getElementById("dive-canvas-base");
  const canvasFx = document.getElementById("dive-canvas-fx");
  const emblemAssembly = document.getElementById("dive-emblem-assembly");
  const ringsRig = document.querySelector(".dive-rings-rig");
  const emblemOrb = document.getElementById("dive-emblem-orb");
  const squircleEl = document.getElementById("dive-squircle");
  const squircleGlint = document.getElementById("dive-squircle-glint");
  const bpGroup = document.getElementById("dive-bp-group");
  const traceA = document.getElementById("dive-trace-a");
  const traceB = document.getElementById("dive-trace-b");
  const fillA = document.getElementById("dive-fill-a");
  const fillB = document.getElementById("dive-fill-b");
  const wordmarkEl = document.getElementById("dive-wordmark");
  const flareH = document.getElementById("dive-flare-h");
  const flashBand = document.getElementById("dive-flash-band");
  const artOrbit = document.getElementById("dive-art-orbit");
  const orbitCards = Array.from(document.querySelectorAll(".dive-orbit-card"));
  const depthFill = document.getElementById("dive-depth-fill");
  const promptBtn = document.getElementById("dive-prompt-btn");
  const promptLabel = document.getElementById("dive-prompt-label");
  const skipBtn = document.getElementById("dive-skip-btn");
  const coordsLabel = document.getElementById("dive-coords-label");
  const phrases = Array.from(document.querySelectorAll(".dive-phrase"));
  const chaosWordEl = document.getElementById("dive-chaos-word");

  // Shared SC Monogram Path2D Geometry (normalized 0..100)
  const SC_D_A = "M 76 26 L 38 26 C 24 26 18 34 18 44 C 18 54 25 60 38 60 L 62 60 C 71 60 76 64 76 72";
  const SC_D_B = "M 24 74 L 62 74 C 76 74 82 66 82 56 C 82 46 75 40 62 40 L 38 40 C 29 40 24 36 24 28";
  const scPathA = typeof Path2D !== "undefined" ? new Path2D(SC_D_A) : null;
  const scPathB = typeof Path2D !== "undefined" ? new Path2D(SC_D_B) : null;

  // Build individual glyphs for scattered-to-structured kinetic phrase
  if (chaosWordEl) {
    const raw = chaosWordEl.textContent.trim();
    const spreads = [
      [-10, -14, -14], [9, 12, 12], [-8, 15, -10], [12, -11, 14],
      [-9, -15, 11], [10, 12, -14], [-12, 10, 10], [12, -13, -12],
      [-7, 13, 11], [11, -10, -9],
    ];
    chaosWordEl.innerHTML = raw
      .split("")
      .map((ch, idx) => {
        const [x, y, r] = spreads[idx % spreads.length];
        return `<span class="dive-glyph" style="--gx:${x}px;--gy:${y}px;--gr:${r}deg">${ch}</span>`;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     04. Camera State, Spring Physics & Auto-Cruise Timing
     -------------------------------------------------------------------------- */
  const state = {
    active: true,
    breaching: false,
    depth: 0,           // smoothed camera depth [0..1]
    targetDepth: 0,     // user-driven or auto-cruise target [0..1]
    momentum: 0,        // flick/wheel inertia velocity for butter-smooth glides
    vel: 0,             // instant Z velocity (drives warp streaks & flare!)
    autoCruise: true,   // gently glides forward until user swipes/drags
    autoPauseUntil: 0,  // pauses auto-cruise briefly after manual swipe
    time: 0,
    lastTs: performance.now(),
    pointerX: 0,        // normalized -1..1
    pointerY: 0,        // normalized -1..1
    smoothPX: 0,
    smoothPY: 0,
    tiltX: 0,
    tiltY: 0,
    dragging: false,
    lastDragY: 0,
    lastDragX: 0,
    lastMoveTs: 0,
    lastSwipeVel: 0,
    tabHidden: false,
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: 1,
    isMobile: window.innerWidth < 760,
    lastDim: -1,
    readyForBreach: false,
    cachedPalId: "",
  };

  /* Pre-baked Offscreen Glow Sprite Cache (50x faster than createRadialGradient!) */
  const spriteCache = { palId: "", coral: null, coralBright: null, cream: null, gold: null, plumLight: null };
  function makeGlowSprite(rgb) {
    const sc = document.createElement("canvas");
    sc.width = sc.height = 64;
    const sctx = sc.getContext("2d");
    const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},1)`);
    g.addColorStop(0.32, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.48)`);
    g.addColorStop(0.68, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.1)`);
    g.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 64, 64);
    return sc;
  }
  function getGlowSprites(pal) {
    const id = document.documentElement.getAttribute("data-theme") || "butter";
    if (spriteCache.palId !== id || !spriteCache.cream) {
      spriteCache.palId = id;
      spriteCache.coral = makeGlowSprite(pal.coral);
      spriteCache.coralBright = makeGlowSprite(pal.coralBright);
      spriteCache.cream = makeGlowSprite(pal.cream);
      spriteCache.gold = makeGlowSprite(pal.gold);
      spriteCache.plumLight = makeGlowSprite(pal.plumLight);
    }
    return spriteCache;
  }
  function stampGlow(ctx, sprite, x, y, radius, alpha) {
    if (alpha <= 0.015 || radius <= 0.5) return;
    ctx.globalAlpha = clamp01(alpha);
    ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
  }

  /* Canvas-native swipe trail points (Zero DOM allocations during swipe!) */
  const swipeTrail = [];
  function pushTrail(x, y) {
    if (swipeTrail.length > 26) swipeTrail.shift();
    swipeTrail.push({ x, y, life: 1 });
  }

  /* --------------------------------------------------------------------------
     05. Procedural 3D Scene Data Generators (Seeded, Crisp, High Density)
     -------------------------------------------------------------------------- */
  const rng = createRng(20261223);

  // Layer A: 3D Volumetric Starfield & Warp Dust Particles
  const STAR_COUNT = state.isMobile ? 260 : 520;
  const stars = [];
  for (let i = 0; i < STAR_COUNT; i++) {
    const angle = rng() * TAU;
    const radius = 0.08 + Math.pow(rng(), 0.7) * 1.65;
    stars.push({
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      z: rng(),
      speed: 0.25 + rng() * 0.9,
      size: 0.65 + rng() * 2.2,
      hueMix: rng(),
      twinkleOffset: rng() * TAU,
      isBokeh: rng() > 0.88,
    });
  }

  // Layer B: Multi-Branch 3D Perspective Portal Rings (Torus Slices)
  const PORTAL_RINGS = [];
  for (let i = 0; i < 20; i++) {
    PORTAL_RINGS.push({
      zOffset: i / 20,
      sides: i % 3 === 0 ? 6 : i % 2 === 0 ? 8 : 64,
      twist: (i * 0.31) % TAU,
      tiltX: (rng() - 0.5) * 0.42,
      tiltY: (rng() - 0.5) * 0.42,
      radiusScale: 0.52 + (i % 5) * 0.14,
      dashed: i % 4 === 1,
      accent: i % 3 === 0,
    });
  }

  // Layer C: 3D Transformer Attention Constellation Nodes & Synaptic Edges
  const NODE_COUNT = state.isMobile ? 48 : 88;
  const neuralNodes = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const phi = Math.acos(1 - 2 * ((i + 0.5) / NODE_COUNT));
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const shell = 0.32 + rng() * 0.72;
    neuralNodes.push({
      bx: Math.sin(phi) * Math.cos(theta) * shell * 1.25,
      by: Math.sin(phi) * Math.sin(theta) * shell * 0.82,
      bz: Math.cos(phi) * shell,
      radius: 1.5 + rng() * 3.1,
      phase: rng() * TAU,
      freq: 0.5 + rng() * 1.4,
      isHub: rng() > 0.82,
      label: "",
    });
  }
  const HUB_LABELS = [
    "vLLM", "RLVR", "CUDA", "PINN", "SHAP", "MCP", "Kafka", "SQL",
    "SLERP", "GQA", "ARIMA", "DoWhy", "AWS", "K8s", "RAG", "PyTorch",
  ];
  let lblIdx = 0;
  neuralNodes.forEach((n) => {
    if (n.isHub && lblIdx < HUB_LABELS.length) {
      n.label = HUB_LABELS[lblIdx++];
    }
  });

  // Precompute sparse synaptic edges + animated traveling data packets
  const neuralEdges = [];
  for (let i = 0; i < neuralNodes.length; i++) {
    for (let j = i + 1; j < neuralNodes.length; j++) {
      const a = neuralNodes[i];
      const b = neuralNodes[j];
      const d = Math.hypot(a.bx - b.bx, a.by - b.by, a.bz - b.bz);
      if (d < 0.52) {
        neuralEdges.push({ i, j, d, pulse: rng(), speed: 0.18 + rng() * 0.45 });
      }
    }
  }

  // Layer D: 3D Harmonic Ribbon Ocean Streams
  const RIBBON_COUNT = state.isMobile ? 10 : 18;
  const ribbons = [];
  for (let i = 0; i < RIBBON_COUNT; i++) {
    const lane = (i / (RIBBON_COUNT - 1)) * 2 - 1;
    ribbons.push({
      yBase: lane * 0.62,
      amp: 0.08 + rng() * 0.14,
      freq: 2.1 + rng() * 2.4,
      phase: rng() * TAU,
      speed: 0.8 + rng() * 1.4,
      width: 1.0 + rng() * 2.2,
      isCoral: i % 3 === 0,
      isGold: i % 5 === 0,
    });
  }

  // Layer E: 3D Spiraling Infinite SC Monogram Vortex Instances
  const VORTEX_COUNT = state.isMobile ? 54 : 96;
  const vortexMarks = [];
  for (let i = 0; i < VORTEX_COUNT; i++) {
    const ring = Math.floor(i / (state.isMobile ? 9 : 12));
    const slot = i % (state.isMobile ? 9 : 12);
    const totalSlots = state.isMobile ? 9 : 12;
    vortexMarks.push({
      baseAngle: (slot / totalSlots) * TAU + ring * 0.28,
      z: i / VORTEX_COUNT,
      orbitRadius: 0.34 + (ring % 4) * 0.16,
      spin: (rng() - 0.5) * 0.6,
      isLight: i % 2 === 0,
    });
  }

  // Layer F: Ambient Floating Micro-Embers (Screen-space Foreground Bokeh)
  const EMBER_COUNT = state.isMobile ? 34 : 68;
  const embers = [];
  for (let i = 0; i < EMBER_COUNT; i++) {
    embers.push({
      x: rng(),
      y: rng(),
      vy: -(0.01 + rng() * 0.035),
      vx: (rng() - 0.5) * 0.014,
      r: 0.9 + rng() * 3.8,
      phase: rng() * TAU,
      isCoral: rng() > 0.45,
    });
  }

  // Layer G: Caustic Shockwave Ripples emitted on swipes & dimension transitions
  const shockwaves = [];
  function emitShockwave(x, y, strength = 1) {
    shockwaves.push({
      x,
      y,
      r: 12,
      maxR: Math.max(state.width, state.height) * (0.34 + strength * 0.28),
      alpha: 0.65 * strength,
      speed: 520 + strength * 280,
    });
  }

  /* --------------------------------------------------------------------------
     05b. Advanced Procedural 3D Geometry: Platonic Lattices, Lorenz Attractor,
          Tensor Glyph Field, Lissajous Surface, Lens Ghosts & Spark Bursts
     -------------------------------------------------------------------------- */

  // Layer H: Exact Platonic Icosahedron + Nested Octahedron Glass Lattice
  const PHI = (1 + Math.sqrt(5)) / 2;
  const ICO_RAW = [
    [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
    [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
    [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  const ICO_EDGES = [];
  for (let i = 0; i < ICO_RAW.length; i++) {
    for (let j = i + 1; j < ICO_RAW.length; j++) {
      const d = Math.hypot(
        ICO_RAW[i][0] - ICO_RAW[j][0],
        ICO_RAW[i][1] - ICO_RAW[j][1],
        ICO_RAW[i][2] - ICO_RAW[j][2]
      );
      if (d < 1.12) ICO_EDGES.push([i, j]);
    }
  }

  const ICO_FACES = [];
  for (let i = 0; i < ICO_RAW.length; i++) {
    for (let j = i + 1; j < ICO_RAW.length; j++) {
      const dij = Math.hypot(
        ICO_RAW[i][0] - ICO_RAW[j][0],
        ICO_RAW[i][1] - ICO_RAW[j][1],
        ICO_RAW[i][2] - ICO_RAW[j][2]
      );
      if (dij >= 1.12) continue;
      for (let k = j + 1; k < ICO_RAW.length; k++) {
        const djk = Math.hypot(
          ICO_RAW[j][0] - ICO_RAW[k][0],
          ICO_RAW[j][1] - ICO_RAW[k][1],
          ICO_RAW[j][2] - ICO_RAW[k][2]
        );
        const dik = Math.hypot(
          ICO_RAW[i][0] - ICO_RAW[k][0],
          ICO_RAW[i][1] - ICO_RAW[k][1],
          ICO_RAW[i][2] - ICO_RAW[k][2]
        );
        if (djk < 1.12 && dik < 1.12) ICO_FACES.push([i, j, k]);
      }
    }
  }

  const OCTA_RAW = [
    [1, 0, 0], [-1, 0, 0],
    [0, 1, 0], [0, -1, 0],
    [0, 0, 1], [0, 0, -1],
  ];
  const OCTA_EDGES = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ];

  // Helper: 3D Euler rotation + perspective projection
  function rotateProject3D(vx, vy, vz, cosY, sinY, cosX, sinX, scale, cx, cy, camDist = 3.2) {
    const x1 = vx * cosY - vz * sinY;
    const z1 = vx * sinY + vz * cosY;
    const y2 = vy * cosX - z1 * sinX;
    const z2 = vy * sinX + z1 * cosX;
    const persp = 2.4 / Math.max(0.6, camDist - z2);
    return {
      x: cx + x1 * scale * persp,
      y: cy + y2 * scale * persp,
      z: z2,
      p: persp,
    };
  }

  // Layer I: RK4 Pre-Integrated 3D Lorenz Strange Attractor (Chaos -> Signal Art)
  const LORENZ_STEPS = state.isMobile ? 360 : 620;
  const lorenzPts = [];
  {
    const sigma = 10;
    const rho = 28;
    const beta = 8 / 3;
    let x = 0.1;
    let y = 0;
    let z = 0;
    const h = 0.008;
    const deriv = (ax, ay, az) => [
      sigma * (ay - ax),
      ax * (rho - az) - ay,
      ax * ay - beta * az,
    ];
    // Warm up onto attractor manifold
    for (let i = 0; i < 220; i++) {
      const [dx, dy, dz] = deriv(x, y, z);
      x += dx * h; y += dy * h; z += dz * h;
    }
    for (let i = 0; i < LORENZ_STEPS; i++) {
      const [k1x, k1y, k1z] = deriv(x, y, z);
      const [k2x, k2y, k2z] = deriv(x + k1x * h * 0.5, y + k1y * h * 0.5, z + k1z * h * 0.5);
      const [k3x, k3y, k3z] = deriv(x + k2x * h * 0.5, y + k2y * h * 0.5, z + k2z * h * 0.5);
      const [k4x, k4y, k4z] = deriv(x + k3x * h, y + k3y * h, z + k3z * h);
      x += (h / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
      y += (h / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
      z += (h / 6) * (k1z + 2 * k2z + 2 * k3z + k4z);
      lorenzPts.push([x / 24, (y / 24), (z - 25) / 24]);
    }
  }

  // Layer J: Floating 3D Tensor & ML Calculus Micro-Glyph Field
  const TENSOR_GLYPHS_POOL = [
    "∇L", "σ(x)", "QKᵀ", "λ", "θ*", "∑", "e⁻ˣ", "01", "10",
    "∫", "α=0.05", "FP8", "P50", "LDA", "d/dt", "→", "μ", "τ",
  ];
  const TENSOR_COUNT = state.isMobile ? 22 : 44;
  const tensorGlyphs = [];
  for (let i = 0; i < TENSOR_COUNT; i++) {
    const ang = rng() * TAU;
    const rad = 0.28 + rng() * 1.1;
    tensorGlyphs.push({
      x: Math.cos(ang) * rad,
      y: Math.sin(ang) * rad * 0.72,
      z: rng(),
      speed: 0.16 + rng() * 0.34,
      text: TENSOR_GLYPHS_POOL[Math.floor(rng() * TENSOR_GLYPHS_POOL.length)],
      size: 9 + Math.floor(rng() * 6),
      drift: rng() * TAU,
      isCoral: rng() > 0.6,
    });
  }

  // Layer K: Optical Anamorphic Lens-Flare Ghost Chain Specs
  const LENS_GHOSTS = [
    { t: -0.35, r: 0.045, sides: 6, alpha: 0.14, hue: "cream" },
    { t: -0.72, r: 0.082, sides: 64, alpha: 0.09, hue: "coral" },
    { t: 0.28, r: 0.032, sides: 6, alpha: 0.18, hue: "gold" },
    { t: 0.56, r: 0.068, sides: 64, alpha: 0.08, hue: "plumLight" },
    { t: 0.92, r: 0.115, sides: 6, alpha: 0.07, hue: "coralBright" },
    { t: 1.32, r: 0.048, sides: 64, alpha: 0.11, hue: "cream" },
    { t: 1.68, r: 0.094, sides: 6, alpha: 0.06, hue: "gold" },
  ];

  // Layer L: 3D Parametric Torus-Knot / Lissajous Harmonic Contour
  const KNOT_STEPS = state.isMobile ? 160 : 260;
  const knotPts = [];
  for (let i = 0; i < KNOT_STEPS; i++) {
    const u = (i / KNOT_STEPS) * TAU;
    const p = 3;
    const q = 5;
    const r = 0.58 + 0.22 * Math.cos(q * u);
    knotPts.push([
      r * Math.cos(p * u),
      0.34 * Math.sin(q * u),
      r * Math.sin(p * u),
    ]);
  }

  // Layer M: True Physics Particle Burst Emitter (Pointer Click / Swipe / Breach)
  const burstParticles = [];
  function emitBurst(x, y, count = 20, speedScale = 1, tint = "mixed") {
    const cap = state.isMobile ? 90 : 180;
    for (let i = 0; i < count; i++) {
      if (burstParticles.length >= cap) burstParticles.shift();
      const ang = (i / count) * TAU + (Math.random() - 0.5) * 0.45;
      const spd = (80 + Math.random() * 280) * speedScale;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.55 + Math.random() * 0.55,
        maxLife: 1.1,
        r: 1.2 + Math.random() * 2.8,
        hue: tint === "mixed" ? (i % 3 === 0 ? "cream" : i % 2 === 0 ? "coralBright" : "gold") : tint,
      });
    }
  }

  // Layer N: Horizon Audio-Free Kinetic Equalizer Ring Specs
  const EQ_BARS = state.isMobile ? 48 : 72;
  const eqPhases = new Float32Array(EQ_BARS);
  for (let i = 0; i < EQ_BARS; i++) eqPhases[i] = rng() * TAU;

  /* --------------------------------------------------------------------------
     07b. Drawing Routines for Advanced 3D Optical & Mathematical Layers
     -------------------------------------------------------------------------- */

  // Draw Platonic Icosahedron + Nested Octahedron Glass Facets
  function drawPolyhedronLattice(ctx, w, h, cx, cy, pal, weight, velBoost) {
    if (weight <= 0.01) return;
    const baseScale = Math.min(w, h) * (state.isMobile ? 0.36 : 0.34);
    const rotY = state.time * 0.26 + state.depth * 3.1 + state.smoothPX * 0.85;
    const rotX = state.time * 0.14 + state.smoothPY * 0.65;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const icoProj = ICO_RAW.map((v) =>
      rotateProject3D(v[0], v[1], v[2], cosY, sinY, cosX, sinX, baseScale, cx, cy, 3.05)
    );

    ctx.save();
    // Depth-sorted translucent glass facets
    const sortedFaces = ICO_FACES.map((f) => {
      const a = icoProj[f[0]];
      const b = icoProj[f[1]];
      const c = icoProj[f[2]];
      return { a, b, c, z: (a.z + b.z + c.z) / 3 };
    }).sort((u, v) => u.z - v.z);

    for (let i = 0; i < sortedFaces.length; i++) {
      const f = sortedFaces[i];
      const light = clamp01((f.z + 0.9) * 0.52);
      // Simple cross-product winding check so front glass faces gleam subtly
      const cross = (f.b.x - f.a.x) * (f.c.y - f.a.y) - (f.b.y - f.a.y) * (f.c.x - f.a.x);
      if (cross <= 0) continue;
      ctx.beginPath();
      ctx.moveTo(f.a.x, f.a.y);
      ctx.lineTo(f.b.x, f.b.y);
      ctx.lineTo(f.c.x, f.c.y);
      ctx.closePath();
      const tint = i % 3 === 0 ? pal.coral : i % 2 === 0 ? pal.plumLight : pal.cream;
      ctx.fillStyle = rgba(tint, light * weight * 0.055);
      ctx.fill();
    }

    // Crisp Icosahedron edges with velocity-driven chromatic split
    const splitPx = clamp(velBoost * 16, 0, 7);
    const drawEdges = (offsetX, offsetY, col, alpha, lw) => {
      ctx.beginPath();
      for (let i = 0; i < ICO_EDGES.length; i++) {
        const a = icoProj[ICO_EDGES[i][0]];
        const b = icoProj[ICO_EDGES[i][1]];
        ctx.moveTo(a.x + offsetX, a.y + offsetY);
        ctx.lineTo(b.x + offsetX, b.y + offsetY);
      }
      ctx.strokeStyle = rgba(col, alpha);
      ctx.lineWidth = lw;
      ctx.stroke();
    };

    if (splitPx > 0.6) {
      drawEdges(-splitPx, 0, pal.coralBright, weight * 0.24, 1.0);
      drawEdges(splitPx, 0, pal.gold, weight * 0.2, 1.0);
    }
    drawEdges(0, 0, pal.cream, weight * 0.24, 1.05);

    // Specular vertex beads
    for (let i = 0; i < icoProj.length; i++) {
      const p = icoProj[i];
      const front = clamp01(p.z * 0.5 + 0.65);
      ctx.fillStyle = rgba(i % 2 === 0 ? pal.cream : pal.coralBright, front * weight * 0.65);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8 * p.p, 0, TAU);
      ctx.fill();
    }

    // Counter-rotating inner Octahedron core
    const octY = -state.time * 0.42 - state.depth * 2.4;
    const octX = state.time * 0.28;
    const ocy = Math.cos(octY);
    const osy = Math.sin(octY);
    const ocx = Math.cos(octX);
    const osx = Math.sin(octX);
    const octProj = OCTA_RAW.map((v) =>
      rotateProject3D(v[0], v[1], v[2], ocy, osy, ocx, osx, baseScale * 0.58, cx, cy, 3.0)
    );
    ctx.beginPath();
    for (let i = 0; i < OCTA_EDGES.length; i++) {
      const a = octProj[OCTA_EDGES[i][0]];
      const b = octProj[OCTA_EDGES[i][1]];
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.strokeStyle = rgba(pal.coralBright, weight * 0.42);
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.restore();
  }

  // Draw 3D Lorenz Strange Attractor Manifold + Glowing Comet Head
  function drawLorenzAttractor(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01 || lorenzPts.length < 4) return;
    const scale = Math.min(w, h) * (state.isMobile ? 0.54 : 0.48);
    const rotY = state.time * 0.22 + state.smoothPX * 0.5 + state.depth * 1.6;
    const rotX = 0.28 + Math.sin(state.time * 0.19) * 0.22 + state.smoothPY * 0.35;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    ctx.save();
    ctx.beginPath();
    let headPt = null;
    const headIdx = Math.floor(((state.time * 0.11 + state.depth * 0.8) % 1) * (lorenzPts.length - 1));
    const tailLen = Math.min(220, lorenzPts.length);

    for (let i = 0; i < lorenzPts.length; i++) {
      const pt = lorenzPts[i];
      const p = rotateProject3D(pt[0], pt[1], pt[2], cosY, sinY, cosX, sinX, scale, cx, cy, 3.3);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
      if (i === headIdx) headPt = p;
    }
    ctx.strokeStyle = rgba(pal.plumLight, weight * 0.28);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Glowing comet arc tracing the strange attractor
    ctx.beginPath();
    for (let k = 0; k < tailLen; k++) {
      const idx = (headIdx - k + lorenzPts.length) % lorenzPts.length;
      const pt = lorenzPts[idx];
      const p = rotateProject3D(pt[0], pt[1], pt[2], cosY, sinY, cosX, sinX, scale, cx, cy, 3.3);
      if (k === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = rgba(pal.coralBright, weight * 0.72);
    ctx.lineWidth = 2.0;
    ctx.stroke();

    if (headPt) {
      const sp = getGlowSprites(pal);
      const prevA = ctx.globalAlpha;
      stampGlow(ctx, sp.coralBright, headPt.x, headPt.y, 24, weight * 0.85);
      ctx.globalAlpha = prevA;
    }
    ctx.restore();
  }

  // Draw Subtle 3D Tensor & ML Calculus Micro-Glyphs Passing Camera
  function drawTensorField(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01) return;
    const fov = Math.min(w, h) * 0.78;
    const travel = state.depth * 2.5 + state.time * 0.05;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < tensorGlyphs.length; i++) {
      const g = tensorGlyphs[i];
      let z = (g.z - travel * g.speed) % 1;
      if (z < 0) z += 1;
      const zSafe = Math.max(0.14, z);
      const px = cx + ((g.x + Math.sin(state.time * 0.5 + g.drift) * 0.05 + state.smoothPX * 0.16 * (1 - zSafe)) / zSafe) * fov * 0.48;
      const py = cy + ((g.y + Math.cos(state.time * 0.45 + g.drift) * 0.04 + state.smoothPY * 0.16 * (1 - zSafe)) / zSafe) * fov * 0.48;
      if (px < -80 || px > w + 80 || py < -60 || py > h + 60) continue;

      const fade = smoothstep(0.14, 0.36, zSafe) * (1 - smoothstep(0.74, 1.0, zSafe));
      const alpha = fade * weight * 0.28;
      if (alpha < 0.015) continue;

      const fs = Math.round(g.size * (0.7 + (1 - zSafe) * 0.85));
      ctx.font = `600 ${fs}px "JetBrains Mono", monospace`;
      ctx.fillStyle = rgba(g.isCoral ? pal.coralBright : pal.cream, alpha);
      ctx.fillText(g.text, px, py);
    }
    ctx.restore();
  }

  // Draw 3D Parametric Torus-Knot Contour in Dimension IV
  function drawLissajousMesh(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01) return;
    const scale = Math.min(w, h) * (state.isMobile ? 0.5 : 0.44);
    const rotY = state.time * 0.32 + state.depth * 2.1 + state.smoothPX * 0.42;
    const rotX = 0.46 + Math.sin(state.time * 0.28) * 0.18 + state.smoothPY * 0.34;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    ctx.save();
    // Double ribbon shadow + primary harmonic trace
    for (let pass = 0; pass < 2; pass++) {
      const phase = pass === 0 ? 0 : 0.14;
      ctx.beginPath();
      for (let i = 0; i <= knotPts.length; i++) {
        const pt = knotPts[i % knotPts.length];
        const wave = 1 + 0.06 * Math.sin(state.time * 2.1 + i * 0.18 + phase * 10);
        const p = rotateProject3D(
          pt[0] * wave,
          pt[1] * wave,
          pt[2] * wave,
          cosY, sinY, cosX, sinX, scale, cx, cy, 2.9
        );
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = rgba(pass === 0 ? pal.gold : pal.coral, weight * (pass === 0 ? 0.22 : 0.34));
      ctx.lineWidth = pass === 0 ? 1.0 : 1.75;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw Procedural Cinema Optics Lens-Flare Ghost Chain
  function drawLensFlareChain(ctx, w, h, cx, cy, pal, velBoost) {
    const srcX = cx - state.smoothPX * w * 0.22;
    const srcY = cy - state.smoothPY * h * 0.18;
    const vx = cx - srcX;
    const vy = cy - srcY;
    const mag = Math.hypot(vx, vy);
    const flarePower = clamp01(0.28 + mag / (Math.min(w, h) * 0.48) + velBoost * 0.7);
    if (flarePower < 0.08) return;

    const minDim = Math.min(w, h);
    ctx.save();
    for (let i = 0; i < LENS_GHOSTS.length; i++) {
      const g = LENS_GHOSTS[i];
      const gx = cx + vx * g.t;
      const gy = cy + vy * g.t;
      const gr = minDim * g.r * (0.9 + velBoost * 0.25);
      const col = pal[g.hue] || pal.cream;
      const alpha = g.alpha * flarePower;

      ctx.beginPath();
      if (g.sides >= 32) {
        ctx.arc(gx, gy, gr, 0, TAU);
      } else {
        for (let s = 0; s <= g.sides; s++) {
          const a = (s / g.sides) * TAU + state.time * 0.08;
          const x = gx + Math.cos(a) * gr;
          const y = gy + Math.sin(a) * gr;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }

      const grad = ctx.createRadialGradient(gx, gy, gr * 0.15, gx, gy, gr);
      grad.addColorStop(0, rgba(col, alpha * 0.45));
      grad.addColorStop(0.75, rgba(col, alpha * 0.8));
      grad.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = rgba(col, alpha * 0.42);
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw Velocity-Reactive Radial Swipe Arc & Acoustic-Free Kinetic Equalizer Ring
  function drawWarpGaugeAndBursts(ctx, w, h, cx, cy, pal, dt, velBoost) {
    const baseR = clamp(Math.min(w, h) * (state.isMobile ? 0.34 : 0.28), 112, 238);
    ctx.save();

    // Subtle circular orbital compass gauge reacting to dive progress & velocity
    const tickAlpha = 0.16 + clamp(velBoost * 0.6, 0, 0.52);
    for (let i = 0; i < EQ_BARS; i++) {
      const a = (i / EQ_BARS) * TAU + state.time * 0.1 + state.depth * 1.4;
      const harmonic = 0.5 + 0.5 * Math.sin(state.time * 3.1 + eqPhases[i] + i * 0.42);
      const len = 3 + harmonic * (6 + velBoost * 24);
      const r0 = baseR;
      const r1 = baseR + len;
      ctx.strokeStyle = rgba(i % 6 === 0 ? pal.coralBright : pal.cream, tickAlpha * (0.4 + harmonic * 0.7));
      ctx.lineWidth = i % 6 === 0 ? 1.8 : 1.0;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // Continuous radial depth sweep arc (no slide segments — pure fluid ring!)
    if (state.depth > 0.005) {
      ctx.strokeStyle = rgba(pal.coral, 0.55);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(
        cx,
        cy,
        baseR - 8,
        -Math.PI / 2,
        -Math.PI / 2 + clamp01(state.depth) * TAU
      );
      ctx.stroke();
    }

    // Update & render spark burst particles via pre-baked sprite cache
    const sp = getGlowSprites(pal);
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const bp = burstParticles[i];
      bp.life -= dt;
      if (bp.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }
      const drag = Math.pow(0.18, dt);
      bp.vx *= drag;
      bp.vy *= drag;
      bp.x += bp.vx * dt;
      bp.y += bp.vy * dt;

      const tAlpha = clamp01(bp.life / bp.maxLife);
      stampGlow(ctx, sp[bp.hue] || sp.coralBright, bp.x, bp.y, bp.r * 3.8, tAlpha * 0.92);
    }
    ctx.globalAlpha = 1;

    // Render canvas-native swipe trail (zero DOM layout thrash!)
    for (let i = swipeTrail.length - 1; i >= 0; i--) {
      const pt = swipeTrail[i];
      pt.life -= dt * 2.8;
      if (pt.life <= 0) {
        swipeTrail.splice(i, 1);
        continue;
      }
      stampGlow(ctx, sp.coralBright, pt.x, pt.y, 12 * pt.life, pt.life * 0.55);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Smooth Color-Temperature Shift Across Depth Strata
  function stratumPalette(basePal, d) {
    // Gently shift coral/gold warmth as the camera travels through the 6 worlds
    const wave = Math.sin(d * Math.PI);
    return {
      ...basePal,
      coral: mixRgb(basePal.coral, basePal.plumLight, wave * 0.16),
      coralBright: mixRgb(basePal.coralBright, basePal.gold, Math.sin(d * TAU) * 0.12 + 0.12),
    };
  }

  // Subtle Atmospheric Polar Grid Floor receding in perspective (Dimensions II & IV)
  function drawHorizonGrid(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01) return;
    const horizonY = cy + h * 0.06 + state.smoothPY * 22;
    const lines = state.isMobile ? 10 : 16;
    const rows = 10;
    const scroll = (state.depth * 6 + state.time * 0.25) % 1;

    ctx.save();
    // Converging meridian lines
    for (let i = -lines / 2; i <= lines / 2; i++) {
      const spread = (i / (lines / 2)) * w * 0.85;
      ctx.strokeStyle = rgba(pal.cream, weight * 0.12);
      ctx.lineWidth = i === 0 ? 1.2 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx + spread * 0.14 + state.smoothPX * 20, horizonY);
      ctx.lineTo(cx + spread * 1.45, h + 20);
      ctx.stroke();
    }
    // Perspective receding latitudinal bands
    for (let r = 0; r < rows; r++) {
      const t = (r + scroll) / rows;
      const y = horizonY + Math.pow(t, 2.2) * (h - horizonY + 20);
      ctx.strokeStyle = rgba(r % 3 === 0 ? pal.coral : pal.cream, weight * t * 0.2);
      ctx.lineWidth = r % 3 === 0 ? 1.2 : 0.8;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     06. HiDPI Dual Canvas Sync
     -------------------------------------------------------------------------- */
  let ctxBase = canvasBase.getContext("2d");
  let ctxFx = canvasFx.getContext("2d");

  function resizeCanvases() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // Cap DPR to 1.5 for locked 60fps across Retina laptops & high-DPR phones
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    state.width = w;
    state.height = h;
    state.dpr = dpr;
    state.isMobile = w < 760;

    [canvasBase, canvasFx].forEach((c) => {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
    });

    ctxBase = canvasBase.getContext("2d");
    ctxFx = canvasFx.getContext("2d");
    ctxBase.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxFx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvases();
  window.addEventListener("resize", resizeCanvases, { passive: true });

  /* --------------------------------------------------------------------------
     07. Dimension Drawing Routines (Base + Additive FX Canvases)
     -------------------------------------------------------------------------- */

  // Helper: Draw chamfered glowing neural filament rail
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
        return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)];
      }
      acc += seg;
    }
    return pts[pts.length - 1];
  }

  function drawFilamentBeam(ctx, pts, progress, pal, alpha, lineW = 2.2) {
    if (progress <= 0 || alpha <= 0.01) return;
    const total = polylineLength(pts);
    const headD = progress * total;
    const tailD = Math.max(0, headD - total * 0.44);

    ctx.save();
    // Base faint hairline rail
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.strokeStyle = rgba(pal.cream, 0.09 * alpha);
    ctx.lineWidth = 1;
    ctx.stroke();

    // Glowing trail
    const hp = samplePolyline(pts, headD);
    const tp = samplePolyline(pts, tailD);
    const grad = ctx.createLinearGradient(tp[0], tp[1], hp[0], hp[1]);
    grad.addColorStop(0, rgba(pal.coral, 0));
    grad.addColorStop(0.55, rgba(pal.coral, 0.72 * alpha));
    grad.addColorStop(1, rgba(pal.cream, 0.98 * alpha));

    const steps = 26;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const [px, py] = samplePolyline(pts, lerp(tailD, headD, i / steps));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = lineW;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    // Radiant ember spark head via pre-baked sprite (zero gradient allocation!)
    const sp = getGlowSprites(pal);
    const r = 24 + lineW * 4;
    const prevA = ctx.globalAlpha;
    stampGlow(ctx, sp.coralBright, hp[0], hp[1], r, alpha * 0.95);
    stampGlow(ctx, sp.cream, hp[0], hp[1], r * 0.45, alpha * 0.9);
    ctx.globalAlpha = prevA;

    // Delicate anamorphic streak
    ctx.strokeStyle = rgba(pal.cream, 0.55 * alpha);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hp[0] - 26, hp[1]);
    ctx.lineTo(hp[0] + 26, hp[1]);
    ctx.stroke();
    ctx.restore();
  }

  // Draw 3D Warp Starfield & Motion-Blur Streaks (Always Alive!)
  function drawStarfield(ctx, w, h, cx, cy, pal, velBoost) {
    const fov = Math.min(w, h) * 0.72;
    const travel = state.depth * 3.4 + state.time * 0.045;
    const streakFactor = 0.012 + clamp(velBoost * 0.28, 0, 0.24);

    ctx.save();
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      let z = (s.z - travel * s.speed) % 1;
      if (z < 0) z += 1;
      const zSafe = Math.max(0.03, z);

      const px = cx + ((s.x + state.smoothPX * 0.14 * (1 - zSafe)) / zSafe) * fov * 0.46;
      const py = cy + ((s.y + state.smoothPY * 0.14 * (1 - zSafe)) / zSafe) * fov * 0.46;

      if (px < -60 || px > w + 60 || py < -60 || py > h + 60) continue;

      const zPrev = clamp(zSafe + streakFactor * s.speed, 0.04, 1.3);
      const qx = cx + ((s.x + state.smoothPX * 0.14 * (1 - zPrev)) / zPrev) * fov * 0.46;
      const qy = cy + ((s.y + state.smoothPY * 0.14 * (1 - zPrev)) / zPrev) * fov * 0.46;

      const nearAlpha = clamp01(1 - zSafe);
      const twinkle = 0.72 + 0.28 * Math.sin(state.time * 2.4 + s.twinkleOffset);
      const col = s.hueMix > 0.62 ? pal.coralBright : s.hueMix > 0.28 ? pal.cream : pal.gold;
      const alpha = nearAlpha * nearAlpha * twinkle * 0.85;

      if (s.isBokeh && nearAlpha > 0.55) {
        const br = s.size * (2.6 + nearAlpha * 5.2);
        const bg = ctx.createRadialGradient(px, py, 0, px, py, br);
        bg.addColorStop(0, rgba(col, alpha * 0.36));
        bg.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(px, py, br, 0, TAU);
        ctx.fill();
      } else {
        ctx.strokeStyle = rgba(col, alpha);
        ctx.lineWidth = s.size * (0.45 + nearAlpha * 0.85);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(qx, qy);
        ctx.lineTo(px, py);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Dimension I: Converging Chamfered Filaments & Origin Cross-Grid
  function drawDimensionFilaments(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01) return;
    const t = state.time;
    const rails = [
      [[0, cy - h * 0.28], [w * 0.24, cy - h * 0.28], [w * 0.36, cy - 52], [cx - 56, cy - 52]],
      [[w, cy + h * 0.28], [w * 0.76, cy + h * 0.28], [w * 0.64, cy + 52], [cx + 56, cy + 52]],
      [[0, cy + h * 0.36], [w * 0.18, cy + h * 0.36], [w * 0.31, cy + 14], [cx - 72, cy + 14]],
      [[w, cy - h * 0.36], [w * 0.82, cy - h * 0.36], [w * 0.69, cy - 14], [cx + 72, cy - 14]],
      [[w * 0.28, 0], [w * 0.28, h * 0.2], [cx - 64, cy - 68], [cx - 12, cy - 68]],
      [[w * 0.72, h], [w * 0.72, h * 0.8], [cx + 64, cy + 68], [cx + 12, cy + 68]],
      [[0, h * 0.1], [w * 0.14, h * 0.1], [w * 0.26, cy - 120], [cx - 110, cy - 120]],
      [[w, h * 0.9], [w * 0.86, h * 0.9], [w * 0.74, cy + 120], [cx + 110, cy + 120]],
    ];

    rails.forEach((pts, i) => {
      const introProg = smoothstep(0, 1.35, t - i * 0.08);
      const pulse = introProg < 1 ? easeOutCubic(introProg) : ((t * 0.28 + i * 0.14) % 1);
      drawFilamentBeam(ctx, pts, pulse, pal, weight * (i > 5 ? 0.62 : 0.96), i < 4 ? 2.4 : 1.7);
    });
  }

  // Dimension II: 3D Projected Portal Rings & Chromatic Tunnel
  function drawPortalTunnel(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01) return;
    const baseR = Math.min(w, h) * 0.56;
    const tunnelMove = state.depth * 2.8 + state.time * 0.09;

    ctx.save();
    for (let i = 0; i < PORTAL_RINGS.length; i++) {
      const rg = PORTAL_RINGS[i];
      let z = (rg.zOffset - tunnelMove) % 1;
      if (z < 0) z += 1;
      const zSafe = Math.max(0.06, z);
      const scale = (1 / zSafe) * 0.24 * rg.radiusScale;
      const r = baseR * scale;
      if (r < 12 || r > Math.max(w, h) * 1.45) continue;

      const fade = smoothstep(0.06, 0.24, zSafe) * (1 - smoothstep(0.75, 1.0, zSafe));
      const alpha = fade * weight * 0.72;
      if (alpha < 0.02) continue;

      const ox = cx + state.smoothPX * 46 * (1 - zSafe);
      const oy = cy + state.smoothPY * 36 * (1 - zSafe);
      const rot = rg.twist + state.time * (i % 2 === 0 ? 0.2 : -0.16) + state.depth * 2.2;

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);
      ctx.scale(1, 0.88 + 0.12 * Math.cos(state.time * 0.7 + i));

      if (rg.dashed) ctx.setLineDash([8, 12]);
      else ctx.setLineDash([]);

      ctx.beginPath();
      if (rg.sides >= 32) {
        ctx.arc(0, 0, r, 0, TAU);
      } else {
        for (let s = 0; s <= rg.sides; s++) {
          const a = (s / rg.sides) * TAU;
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }

      const strokeCol = rg.accent ? pal.coral : pal.cream;
      ctx.strokeStyle = rgba(strokeCol, alpha);
      ctx.lineWidth = rg.accent ? 1.8 : 1.1;
      ctx.stroke();

      // Delicate chromatic offset echo on hero rings
      if (rg.accent && alpha > 0.25) {
        ctx.translate(3, -2);
        ctx.strokeStyle = rgba(pal.plumLight, alpha * 0.45);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // Dimension III: 3D Force-Projected Transformer Attention Constellation
  function drawNeuralConstellation(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01) return;
    const rotY = state.time * 0.24 + state.smoothPX * 0.65 + state.depth * 1.8;
    const rotX = 0.22 * Math.sin(state.time * 0.35) + state.smoothPY * 0.45;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const scale = Math.min(w, h) * (state.isMobile ? 0.56 : 0.62);

    const projected = new Array(neuralNodes.length);
    for (let i = 0; i < neuralNodes.length; i++) {
      const n = neuralNodes[i];
      const breathe = 1 + 0.08 * Math.sin(state.time * n.freq + n.phase);
      let x = n.bx * breathe;
      let y = n.by * breathe;
      let z = n.bz * breathe;

      // Rotate Y then X
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      const ry = y * cosX - rz * sinX;
      const fz = y * sinX + rz * cosX;

      const persp = 2.6 / (3.1 - fz);
      projected[i] = {
        x: cx + rx * scale * persp,
        y: cy + ry * scale * persp,
        z: fz,
        p: persp,
        n,
      };
    }

    ctx.save();
    // Draw synaptic edges + glowing attention packets
    for (let e = 0; e < neuralEdges.length; e++) {
      const ed = neuralEdges[e];
      const pa = projected[ed.i];
      const pb = projected[ed.j];
      const depthA = clamp01((pa.z + pb.z) * 0.35 + 0.52);
      const alpha = depthA * weight * 0.34;
      if (alpha < 0.02) continue;

      ctx.strokeStyle = rgba(e % 4 === 0 ? pal.coral : pal.cream, alpha);
      ctx.lineWidth = e % 4 === 0 ? 1.15 : 0.7;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();

      // Traveling signal packet along every third edge
      if (e % 3 === 0) {
        const u = (state.time * ed.speed + ed.pulse) % 1;
        const kx = lerp(pa.x, pb.x, u);
        const ky = lerp(pa.y, pb.y, u);
        const pr = 2.2 * ((pa.p + pb.p) * 0.5);
        ctx.fillStyle = rgba(pal.coralBright, depthA * weight * 0.92);
        ctx.beginPath();
        ctx.arc(kx, ky, pr, 0, TAU);
        ctx.fill();
      }
    }

    // Draw depth-sorted nodes & hub labels via pre-baked glow sprites
    const sp = getGlowSprites(pal);
    const sorted = projected.slice().sort((a, b) => a.z - b.z);
    for (let i = 0; i < sorted.length; i++) {
      const item = sorted[i];
      const n = item.n;
      const front = clamp01(item.z * 0.45 + 0.62);
      const nr = n.radius * item.p * (n.isHub ? 1.5 : 0.9);
      const col = n.isHub ? pal.coralBright : pal.cream;

      stampGlow(ctx, n.isHub ? sp.coralBright : sp.cream, item.x, item.y, nr * 4.2, front * weight * 0.58);
      ctx.globalAlpha = 1;

      // Crisp core
      ctx.fillStyle = rgba(col, front * weight * 0.95);
      ctx.beginPath();
      ctx.arc(item.x, item.y, nr, 0, TAU);
      ctx.fill();

      if (n.label && front > 0.48 && weight > 0.35) {
        ctx.font = `600 ${Math.round(10 * item.p)}px "JetBrains Mono", monospace`;
        ctx.fillStyle = rgba(pal.cream, front * weight * 0.78);
        ctx.fillText(n.label, item.x + nr + 6, item.y + 3);
      }
    }
    ctx.restore();
  }

  // Dimension IV: 3D Harmonic Blown-Glass Ribbon Ocean & Oscilloscope Terrain
  function drawHarmonicRibbons(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01) return;
    const segs = state.isMobile ? 48 : 88;
    const waveT = state.time * 1.1;

    ctx.save();
    for (let r = 0; r < ribbons.length; r++) {
      const rb = ribbons[r];
      const baseAlpha = (0.28 + (1 - Math.abs(rb.yBase)) * 0.56) * weight;
      const strokeCol = rb.isCoral ? pal.coralBright : rb.isGold ? pal.gold : pal.cream;

      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const x = (u - 0.06) * w * 1.12;
        const env = Math.sin(u * Math.PI);
        const yWave =
          Math.sin(u * rb.freq * Math.PI + waveT * rb.speed + rb.phase) * rb.amp * h * 0.62 +
          Math.cos(u * (rb.freq * 2.1) * Math.PI - waveT * 0.7 + r) * rb.amp * h * 0.22;
        const tilt = state.smoothPY * 48 * (rb.yBase);
        const y = cy + rb.yBase * h * 0.46 + yWave * (0.4 + env * 0.78) + tilt;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Soft outer glow pass
      if (rb.isCoral) {
        ctx.strokeStyle = rgba(pal.coral, baseAlpha * 0.28);
        ctx.lineWidth = rb.width * 5.2;
        ctx.stroke();
      }
      ctx.strokeStyle = rgba(strokeCol, baseAlpha);
      ctx.lineWidth = rb.width;
      ctx.stroke();
    }

    // Center harmonic horizon line
    const hy = cy + state.smoothPY * 16;
    const hg = ctx.createLinearGradient(0, hy, w, hy);
    hg.addColorStop(0, rgba(pal.coral, 0));
    hg.addColorStop(0.5, rgba(pal.cream, 0.42 * weight));
    hg.addColorStop(1, rgba(pal.coral, 0));
    ctx.strokeStyle = hg;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, hy);
    ctx.lineTo(w, hy);
    ctx.stroke();
    ctx.restore();
  }

  // Dimension V: Infinite 3D Spiraling SC Monogram Vortex Tunnel
  function drawMonogramVortex(ctx, w, h, cx, cy, pal, weight) {
    if (weight <= 0.01 || !scPathA || !scPathB) return;
    const speed = state.depth * 3.1 + state.time * 0.14;
    const spread = Math.min(w, h) * 0.88;

    ctx.save();
    for (let i = 0; i < vortexMarks.length; i++) {
      const m = vortexMarks[i];
      let z = (m.z - speed) % 1;
      if (z < 0) z += 1;
      const zSafe = Math.max(0.08, z);

      const angle = m.baseAngle + state.time * 0.14 + (1 - zSafe) * 0.85 + state.smoothPX * 0.35;
      const rDist = (m.orbitRadius / zSafe) * spread * 0.45;
      const x = cx + Math.cos(angle) * rDist;
      const y = cy + Math.sin(angle) * rDist * 0.78;
      if (x < -120 || x > w + 120 || y < -120 || y > h + 120) continue;

      const fade = smoothstep(0.08, 0.25, zSafe) * (1 - smoothstep(0.76, 1.0, zSafe));
      const alpha = fade * weight * 0.72;
      if (alpha < 0.03) continue;

      const scale = clamp((1 / zSafe) * 0.16, 0.08, 1.05);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle * 0.4 + state.time * m.spin);
      ctx.scale(scale, scale);
      ctx.translate(-50, -50);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 10;
      ctx.strokeStyle = rgba(m.isLight ? pal.cream : pal.coral, alpha);
      ctx.stroke(scPathA);
      ctx.strokeStyle = rgba(m.isLight ? pal.coralBright : pal.cream, alpha * 0.85);
      ctx.stroke(scPathB);
      ctx.restore();
    }
    ctx.restore();
  }

  // Persistent Foreground Bokeh Embers & Shockwave Ripples
  function drawEmbersAndRipples(ctx, w, h, pal, dt) {
    const sp = getGlowSprites(pal);
    ctx.save();
    for (let i = 0; i < embers.length; i++) {
      const e = embers[i];
      e.y += e.vy * dt * (1 + state.vel * 6);
      e.x += e.vx * dt + Math.sin(state.time + e.phase) * 0.0005;
      if (e.y < -0.04) { e.y = 1.04; e.x = Math.random(); }
      if (e.x < -0.04) e.x = 1.04;
      if (e.x > 1.04) e.x = -0.04;

      const px = e.x * w + state.smoothPX * 20;
      const py = e.y * h + state.smoothPY * 14;
      const alpha = (0.18 + 0.25 * (0.5 + 0.5 * Math.sin(state.time * 1.9 + e.phase)));
      stampGlow(ctx, e.isCoral ? sp.coralBright : sp.cream, px, py, e.r * 3.4, alpha);
    }
    ctx.globalAlpha = 1;

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += sw.speed * dt;
      sw.alpha *= Math.pow(0.22, dt);
      if (sw.alpha < 0.015 || sw.r > sw.maxR) {
        shockwaves.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = rgba(pal.coral, sw.alpha);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, TAU);
      ctx.stroke();

      ctx.strokeStyle = rgba(pal.cream, sw.alpha * 0.45);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, Math.max(0, sw.r - 14), 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     08. DOM Choreography Linked Continuously to Camera Depth (0.0 -> 1.0)
     -------------------------------------------------------------------------- */
  const DIM_COORDS = [
    "ORIGIN · 0.00 AU",
    "PORTAL · 0.25 AU",
    "SYNAPSE · 0.45 AU",
    "HARMONIC · 0.65 AU",
    "VORTEX · 0.82 AU",
    "HORIZON · 1.00 AU",
  ];

  function updateDOM(d) {
    // 1. Direct GPU-only ring rig tilt (NO root CSS custom-property recalc storm!)
    if (ringsRig) {
      const rScale = d < 0.18 ? 1 : d < 0.36 ? 1.06 : d < 0.54 ? 1.2 : d < 0.72 ? 1.32 : d < 0.88 ? 0.96 : 1.02;
      ringsRig.style.transform =
        `rotateX(${(state.smoothPY * -12).toFixed(2)}deg) ` +
        `rotateY(${(state.smoothPX * 12).toFixed(2)}deg) ` +
        `scale(${rScale})`;
    }

    // Active dimension index for subtle atmospheric glows
    const dimIdx = d < 0.18 ? 0 : d < 0.36 ? 1 : d < 0.54 ? 2 : d < 0.72 ? 3 : d < 0.88 ? 4 : 5;
    if (dimIdx !== state.lastDim) {
      state.lastDim = dimIdx;
      worldEl.setAttribute("data-dim", String(dimIdx));
      if (coordsLabel) coordsLabel.textContent = DIM_COORDS[dimIdx];
      emitShockwave(state.width / 2, state.height / 2, 0.75);
      emitBurst(state.width / 2, state.height / 2, state.isMobile ? 12 : 22, 0.75, "mixed");
    }

    // 2. Center SC Emblem Evolution (Blueprint -> Liquid Fill -> Squircle -> Finale Lockup)
    const traceProg = smoothstep(0.02, 0.16, d);
    const fillProg = smoothstep(0.11, 0.25, d);
    const bpShow = d > 0.02 && d < 0.24;
    const squircleShow = d >= 0.18 && d < 0.33;
    const emblemAlpha = d < 0.32
      ? 1
      : d >= 0.84
        ? smoothstep(0.84, 0.94, d)
        : 1 - smoothstep(0.28, 0.36, d);
    const emblemScale = d < 0.34
      ? 0.92 + smoothstep(0, 0.28, d) * 0.24
      : d >= 0.84
        ? 0.86 + smoothstep(0.84, 0.98, d) * 0.16
        : 1.2;

    if (bpGroup) bpGroup.style.opacity = bpShow ? "1" : "0";
    if (traceA) traceA.style.strokeDashoffset = String((1 - easeOutCubic(traceProg)) * 340);
    if (traceB) traceB.style.strokeDashoffset = String((1 - easeOutCubic(clamp01(traceProg * 1.08 - 0.06))) * 340);

    const fVal = easeOutCubic(d >= 0.84 ? 1 : fillProg);
    if (fillA) {
      fillA.style.opacity = String(fVal);
      fillA.style.transform = `scale(${0.92 + fVal * 0.08})`;
    }
    if (fillB) {
      fillB.style.opacity = String(fVal);
      fillB.style.transform = `scale(${0.92 + fVal * 0.08})`;
    }

    if (squircleEl) {
      squircleEl.style.opacity = squircleShow ? "1" : "0";
      squircleEl.style.transform = squircleShow ? "scale(1) rotate(0deg)" : "scale(0.68) rotate(-10deg)";
    }
    if (squircleGlint) {
      squircleGlint.style.opacity = squircleShow ? "1" : "0";
      squircleGlint.style.setProperty("--glint-x", `${(50 + state.smoothPX * 35).toFixed(1)}%`);
      squircleGlint.style.setProperty("--glint-y", `${(50 + state.smoothPY * 35).toFixed(1)}%`);
    }

    if (emblemAssembly) {
      emblemAssembly.style.opacity = String(clamp01(emblemAlpha));
      emblemAssembly.style.transform =
        `translate3d(${(state.smoothPX * -18).toFixed(1)}px, ${(state.smoothPY * -14).toFixed(1)}px, 0) ` +
        `scale(${emblemScale.toFixed(3)}) ` +
        `rotateX(${(state.smoothPY * -8).toFixed(2)}deg) rotateY(${(state.smoothPX * 10).toFixed(2)}deg)`;
    }
    emblemOrb?.classList.toggle("is-resting", d >= 0.86 || d < 0.05);

    // Wordmark crystallizes during Dimension II and grand Finale Dimension VI
    const showWord = (d >= 0.16 && d < 0.34) || d >= 0.86;
    if (wordmarkEl) {
      wordmarkEl.style.opacity = showWord ? "1" : "0";
      wordmarkEl.style.transform = showWord ? "translate3d(0,0,0)" : "translate3d(0,22px,0)";
    }

    // Horizontal anamorphic flare peaks at portal warp & finale
    flareH?.classList.toggle("is-active", (d >= 0.17 && d <= 0.31) || d >= 0.89);

    // Velocity surge flash glow
    if (flashBand) {
      flashBand.style.opacity = String(clamp(state.vel * 1.4, 0, 0.72));
    }

    // 3. Floating Poetic Statements (NO Slides, Smooth Depth Fade In/Out)
    // Phrases map cleanly to Dimensions III, IV, and V
    const phraseWindows = [
      [0.36, 0.54], // Raw data becomes signal / scattered -> control
      [0.54, 0.72], // Verified under real physics (metric capsules)
      [0.72, 0.85], // Crafted across systems (orbiting artworks)
    ];
    phrases.forEach((el, idx) => {
      const [st, en] = phraseWindows[idx] || [2, 3];
      const live = d >= st && d < en;
      const passed = d >= en;
      el.classList.toggle("is-live", live);
      el.classList.toggle("is-passed", passed);
      if (idx === 0) {
        el.classList.toggle("is-snapped", d >= 0.415);
      }
    });

    // 4. Floating Orbit Project Artwork Cards inside Dimension V
    const showOrbit = d >= 0.70 && d < 0.87;
    artOrbit?.classList.toggle("is-live", showOrbit);
    if (showOrbit) {
      const local = (d - 0.70) / 0.17;
      orbitCards.forEach((card, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const floatY = Math.sin(state.time * 1.2 + i * 1.1) * 10;
        const tx = state.smoothPX * (18 + i * 4) * dir;
        const ty = state.smoothPY * (14 + i * 3) + floatY + (local - 0.5) * -36 * dir;
        const sc = 0.88 + Math.sin(local * Math.PI) * 0.16;
        card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${(dir * 2.5).toFixed(1)}deg)`;
      });
    }

    // 5. Hairline Depth Progress & Ready-to-Breach CTA
    if (depthFill) depthFill.style.transform = `scaleX(${clamp01(d).toFixed(3)})`;

    const ready = d >= 0.91;
    if (ready !== state.readyForBreach) {
      state.readyForBreach = ready;
      promptBtn?.classList.toggle("is-ready", ready);
      if (promptLabel) {
        promptLabel.textContent = ready
          ? "Swipe up to enter the portfolio"
          : "Swipe to dive into the experience";
      }
    }
  }

  /* --------------------------------------------------------------------------
     09. Main 60fps Render Loop (Auto-Cruise + Spring Camera)
     -------------------------------------------------------------------------- */
  function frame(now) {
    if (!state.active) return;
    if (state.tabHidden) {
      state.lastTs = now;
      requestAnimationFrame(frame);
      return;
    }

    const dt = Math.min(0.033, Math.max(0.001, (now - state.lastTs) / 1000));
    state.lastTs = now;

    // During breach fade-out, freeze heavy canvas drawing so GPU spends 100% on silky opacity crossfade!
    if (state.breaching) return;

    state.time += dt;

    // Apply flick/wheel momentum inertia for buttery native swipe feel
    if (Math.abs(state.momentum) > 0.0008) {
      state.targetDepth = clamp(state.targetDepth + state.momentum * dt, 0, 1);
      state.momentum *= Math.exp(-4.6 * dt);
      if (state.targetDepth >= 0.96 && state.momentum > 0.04) {
        breachIntoPortfolio();
        return;
      }
    } else {
      state.momentum = 0;
    }

    // Gentle auto-cruise through the 6 dimensions (~15 seconds total!)
    if (state.autoCruise && !state.dragging && now > state.autoPauseUntil && state.targetDepth < 0.95) {
      state.targetDepth = Math.min(0.95, state.targetDepth + dt * 0.068);
    }

    // Smooth spring-damped virtual camera depth
    const prevDepth = state.depth;
    const damp = 1 - Math.exp(-8.5 * dt);
    state.depth = lerp(state.depth, state.targetDepth, damp);
    state.vel = Math.abs(state.depth - prevDepth) / dt;

    // Smooth pointer/gyro parallax
    const pDamp = 1 - Math.exp(-8 * dt);
    state.smoothPX = lerp(state.smoothPX, state.pointerX + state.tiltX, pDamp);
    state.smoothPY = lerp(state.smoothPY, state.pointerY + state.tiltY, pDamp);

    const w = state.width;
    const h = state.height;
    const cx = w / 2;
    const cy = h / 2;
    const pal = stratumPalette(currentPal(), state.depth);

    // Clear dual HiDPI buffers cleanly
    ctxBase.clearRect(0, 0, w, h);
    ctxFx.clearRect(0, 0, w, h);

    // Compute cross-dissolving dimension weights (true seamless Z flythrough)
    const wFilaments = bandWeight(state.depth, 0.0, 0.24, 0.08) + bandWeight(state.depth, 0.86, 1.05, 0.08) * 0.72;
    const wPortal = bandWeight(state.depth, 0.14, 0.42, 0.09);
    const wNeural = bandWeight(state.depth, 0.34, 0.58, 0.09);
    const wRibbons = bandWeight(state.depth, 0.52, 0.76, 0.09);
    const wVortex = bandWeight(state.depth, 0.70, 0.92, 0.08);
    const wPoly = clamp01(
      bandWeight(state.depth, 0.02, 0.34, 0.1) * 0.85 +
      bandWeight(state.depth, 0.84, 1.04, 0.09) * 0.9
    );
    const wGrid = clamp01(
      bandWeight(state.depth, 0.16, 0.40, 0.08) * 0.72 +
      bandWeight(state.depth, 0.54, 0.74, 0.09) * 0.82
    );

    // Base Canvas (Atmospheric Depth + Perspective Structure)
    const mobDim = state.isMobile && state.depth > 0.34 && state.depth < 0.85 ? 0.62 : 1;
    drawStarfield(ctxBase, w, h, cx, cy, pal, state.vel);
    drawHorizonGrid(ctxBase, w, h, cx, cy, pal, wGrid * mobDim);
    drawPortalTunnel(ctxBase, w, h, cx, cy, pal, wPortal * mobDim);
    drawLorenzAttractor(ctxBase, w, h, cx, cy, pal, wNeural * 0.72 * mobDim);
    drawHarmonicRibbons(ctxBase, w, h, cx, cy, pal, wRibbons * mobDim);
    drawLissajousMesh(ctxBase, w, h, cx, cy, pal, wRibbons * 0.78 * mobDim);
    drawMonogramVortex(ctxBase, w, h, cx, cy, pal, wVortex * (state.isMobile ? 0.72 : 1));

    // Additive FX Canvas (Optics + Specular Geometry + Interactive Particles)
    drawPolyhedronLattice(ctxFx, w, h, cx, cy, pal, wPoly, state.vel);
    drawDimensionFilaments(ctxFx, w, h, cx, cy, pal, clamp01(wFilaments));
    drawNeuralConstellation(ctxFx, w, h, cx, cy, pal, wNeural * (state.isMobile ? 0.62 : 0.88));
    drawTensorField(ctxFx, w, h, cx, cy, pal, clamp01(wNeural * 0.78 + wVortex * 0.3) * mobDim);
    drawLensFlareChain(ctxFx, w, h, cx, cy, pal, state.vel);
    drawWarpGaugeAndBursts(ctxFx, w, h, cx, cy, pal, dt, state.vel);
    drawEmbersAndRipples(ctxFx, w, h, pal, dt);

    updateDOM(state.depth);
    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------------------
     10. Silky GPU Dive-Through Crossfade Reveal into the Live Portfolio
     -------------------------------------------------------------------------- */
  function breachIntoPortfolio() {
    if (state.breaching || !state.active) return;
    state.breaching = true;
    state.dragging = false;
    state.momentum = 0;
    state.targetDepth = 1.0;
    worldEl.classList.remove("is-dragging");
    worldEl.classList.add("is-breaching");
    worldEl.setAttribute("aria-hidden", "true");

    // Let the hero play smoothly right as the veil clears
    document.documentElement.classList.remove("dive-active");
    document.body.classList.remove("dive-active");

    setTimeout(() => {
      state.active = false;
      worldEl.classList.add("is-gone");
      window.dispatchEvent(new Event("sc-dive-complete"));
    }, 700);
  }

  function replayDiveWorld() {
    state.active = true;
    state.breaching = false;
    state.depth = 0;
    state.targetDepth = 0;
    state.momentum = 0;
    state.vel = 0;
    state.time = 0;
    state.lastDim = -1;
    state.readyForBreach = false;
    state.autoCruise = true;
    state.autoPauseUntil = 0;
    shockwaves.length = 0;
    burstParticles.length = 0;
    swipeTrail.length = 0;
    if (promptLabel) promptLabel.textContent = "Swipe to dive into the experience";
    promptBtn?.classList.remove("is-ready");
    worldEl.classList.remove("is-gone", "is-breaching", "is-dragging");
    worldEl.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("dive-active");
    document.body.classList.add("dive-active");
    window.scrollTo({ top: 0, behavior: "instant" });
    state.lastTs = performance.now();
    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------------------
     11. Butter-Smooth Swipe, Momentum Flick, Wheel, Drag & Keyboard Physics
     -------------------------------------------------------------------------- */
  function spawnRipple(x, y) {
    emitShockwave(x, y, 0.45);
    emitBurst(x, y, state.isMobile ? 6 : 12, 0.56, "coralBright");
  }

  function nudgeDepth(delta) {
    state.autoPauseUntil = performance.now() + 2400;
    state.targetDepth = clamp(state.targetDepth + delta, 0, 1);
    if (state.targetDepth >= 0.96 && delta > 0) {
      breachIntoPortfolio();
    }
  }

  // Wheel / Trackpad continuous Z-axis flythrough with gentle glide
  worldEl.addEventListener(
    "wheel",
    (e) => {
      if (!state.active || state.breaching) return;
      e.preventDefault();
      const raw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const step = clamp(raw * 0.00075, -0.09, 0.09);
      state.momentum = clamp(state.momentum * 0.55 + step * 5.2, -0.8, 0.95);
      nudgeDepth(step);
    },
    { passive: false }
  );

  // Touch drag / flick with native momentum & preventDefault so OS never fights swipe!
  worldEl.addEventListener(
    "touchstart",
    (e) => {
      if (!state.active || state.breaching) return;
      if (e.target.closest("button")) return;
      const t = e.touches[0];
      if (!t) return;
      state.dragging = true;
      state.momentum = 0;
      state.lastSwipeVel = 0;
      state.lastMoveTs = performance.now();
      worldEl.classList.add("is-dragging");
      state.lastDragY = t.clientY;
      state.lastDragX = t.clientX;
      spawnRipple(t.clientX, t.clientY);
    },
    { passive: true }
  );

  worldEl.addEventListener(
    "touchmove",
    (e) => {
      if (!state.dragging || !state.active || state.breaching) return;
      const t = e.touches[0];
      if (!t) return;
      e.preventDefault();
      const now = performance.now();
      const dtTouch = Math.max(0.008, (now - state.lastMoveTs) / 1000);
      state.lastMoveTs = now;

      const dy = state.lastDragY - t.clientY; // swipe UP -> positive dive!
      const dx = state.lastDragX - t.clientX; // swipe LEFT -> positive dive!
      state.lastDragY = t.clientY;
      state.lastDragX = t.clientX;
      state.pointerX = (t.clientX / state.width - 0.5) * 2;
      state.pointerY = (t.clientY / state.height - 0.5) * 2;
      pushTrail(t.clientX, t.clientY);

      const step = ((dy + dx * 0.35) / Math.max(state.height * 0.78, 360)) * 0.98;
      state.lastSwipeVel = clamp(step / dtTouch, -1.6, 1.8);
      state.autoPauseUntil = now + 2400;
      state.targetDepth = clamp(state.targetDepth + step, 0, 1);
    },
    { passive: false }
  );

  function finishTouchGesture() {
    if (!state.dragging) return;
    state.dragging = false;
    worldEl.classList.remove("is-dragging");
    state.momentum = state.lastSwipeVel * 0.58;
    if (state.targetDepth >= 0.90 || (state.targetDepth >= 0.80 && state.lastSwipeVel > 0.45)) {
      breachIntoPortfolio();
    }
  }

  worldEl.addEventListener("touchend", finishTouchGesture, { passive: true });
  worldEl.addEventListener("touchcancel", finishTouchGesture, { passive: true });

  // Desktop pointer parallax + click-and-drag dive
  worldEl.addEventListener(
    "pointermove",
    (e) => {
      if (!state.active || state.breaching) return;
      state.pointerX = (e.clientX / state.width - 0.5) * 2;
      state.pointerY = (e.clientY / state.height - 0.5) * 2;
      if (state.dragging && e.pointerType === "mouse") {
        const now = performance.now();
        const dtDrag = Math.max(0.008, (now - state.lastMoveTs) / 1000);
        state.lastMoveTs = now;
        const dy = state.lastDragY - e.clientY;
        state.lastDragY = e.clientY;
        pushTrail(e.clientX, e.clientY);
        const step = (dy / Math.max(state.height * 0.82, 400)) * 1.02;
        state.lastSwipeVel = clamp(step / dtDrag, -1.4, 1.6);
        state.autoPauseUntil = now + 2400;
        state.targetDepth = clamp(state.targetDepth + step, 0, 1);
      }
    },
    { passive: true }
  );

  worldEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    if (e.pointerType === "mouse") {
      state.dragging = true;
      state.momentum = 0;
      state.lastSwipeVel = 0;
      state.lastMoveTs = performance.now();
      worldEl.classList.add("is-dragging");
      state.lastDragY = e.clientY;
      spawnRipple(e.clientX, e.clientY);
    }
  });

  function finishPointerGesture() {
    if (!state.dragging) return;
    state.dragging = false;
    worldEl.classList.remove("is-dragging");
    state.momentum = state.lastSwipeVel * 0.45;
    if (state.targetDepth >= 0.92 || (state.targetDepth >= 0.84 && state.lastSwipeVel > 0.45)) {
      breachIntoPortfolio();
    }
  }
  window.addEventListener("pointerup", finishPointerGesture);
  window.addEventListener("pointercancel", finishPointerGesture);

  // Subtle mobile gyroscope tilt parallax (non-intrusive, supported devices only)
  if (typeof window.DeviceOrientationEvent !== "undefined" && state.isMobile) {
    window.addEventListener(
      "deviceorientation",
      (e) => {
        if (!state.active || state.dragging) return;
        if (typeof e.gamma === "number" && typeof e.beta === "number") {
          state.tiltX = clamp(e.gamma / 34, -0.55, 0.55);
          state.tiltY = clamp((e.beta - 45) / 40, -0.55, 0.55);
        }
      },
      { passive: true }
    );
  }

  // Prompt button: dives smoothly deeper, or breaches immediately once near horizon
  promptBtn?.addEventListener("click", () => {
    if (state.targetDepth >= 0.82) {
      breachIntoPortfolio();
    } else {
      nudgeDepth(0.24);
      emitShockwave(state.width / 2, state.height / 2, 0.95);
    }
  });

  skipBtn?.addEventListener("click", breachIntoPortfolio);

  // Keyboard support
  document.addEventListener("keydown", (e) => {
    if (!state.active || state.breaching) return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      if (state.targetDepth >= 0.86) breachIntoPortfolio();
      else nudgeDepth(0.2);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      nudgeDepth(-0.18);
    } else if (e.key === "Enter" || e.key === "Escape") {
      breachIntoPortfolio();
    }
  });

  // Battery & thermal safety when tab is hidden
  document.addEventListener("visibilitychange", () => {
    state.tabHidden = document.hidden;
    if (!document.hidden) state.lastTs = performance.now();
  });

  // Wire replay triggers inside the main portfolio
  window.scReplayIntro = replayDiveWorld;
  document.querySelectorAll("[data-replay-intro]").forEach((btn) => {
    btn.addEventListener("click", replayDiveWorld);
  });

  // Boot fresh on EVERY single page refresh!
  document.documentElement.classList.add("dive-active");
  document.body.classList.add("dive-active");
  window.scrollTo(0, 0);
  requestAnimationFrame(frame);
})();
