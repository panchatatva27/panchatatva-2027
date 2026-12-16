/**
 * PANCHATATVA 2027 — Cinematic 3D Opening Experience (~4.6s)
 * ---------------------------------------------------------------------------
 * 1. Displays the full living Tree-of-Elements emblem with all 5 forces active:
 *    - Agni (upper-right fire) flickering, curling & emitting rising embers
 *    - Jal (upper-left water) rippling with spray highlights
 *    - Vayu (lower-right wind) swirling silver streams
 *    - Prithvi (lower-left earth) drifting golden dust motes
 *    - Akash (canopy halo) pulsing cosmic violet energy & starlight
 * 2. Smoothly accelerates a 3D perspective camera forward into the heart of
 *    the emblem, sweeping 3D elemental particles & stars past the lens.
 * 3. Automatically transitions seamlessly into the Panchatatva homepage.
 */

window.initPanchatatvaIntro = () => {
  const overlay = document.getElementById("intro-overlay");
  const glCanvas = document.getElementById("intro-gl-canvas");
  const fxCanvas = document.getElementById("intro-fx-canvas");
  if (!overlay || !glCanvas || !fxCanvas) return;

  // Skip immediately only when landing directly on a specific inner section hash
  const rawHash = window.location.hash.replace(/^#/, "").split("/")[0];
  const innerRoutes = new Set([
    "about",
    "elements",
    "domains",
    "challenge",
    "eligibility",
    "experience",
    "sponsors",
    "register",
    "faq",
    "contact"
  ]);
  if (rawHash && innerRoutes.has(rawHash)) {
    overlay.remove();
    document.body.classList.remove("intro-locked");
    return;
  }

  document.body.classList.add("intro-locked");

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const gl =
    glCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false }) ||
    glCanvas.getContext("experimental-webgl", { alpha: true, antialias: true });
  const fxCtx = fxCanvas.getContext("2d");

  const vsSource = `
    attribute vec2 a_pos;
    varying vec2 v_screen;
    void main() {
      v_screen = a_pos * 0.5 + 0.5;
      v_screen.y = 1.0 - v_screen.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSource = `
    precision highp float;
    uniform sampler2D u_tex;
    uniform float u_time;
    uniform float u_travel;
    uniform float u_screen_aspect;
    uniform float u_img_aspect;
    varying vec2 v_screen;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = p * 2.05 + vec2(13.7, 7.3);
        a *= 0.5;
      }
      return v;
    }

    float ellipMask(vec2 uv, vec2 c, vec2 r) {
      vec2 d = (uv - c) / r;
      return smoothstep(1.0, 0.14, dot(d, d));
    }

    void main() {
      // Fit 1024x682 emblem cleanly inside any desktop or mobile viewport
      vec2 centered = v_screen - 0.5;
      if (u_screen_aspect > u_img_aspect) {
        centered.x *= u_screen_aspect / u_img_aspect;
      } else {
        centered.y *= u_img_aspect / u_screen_aspect;
      }
      // Subtle generous margin on initial view
      centered *= 1.08;

      // 3D Camera travel toward the Tree heart (0.492, 0.305)
      vec2 pivot = vec2(0.492, 0.305);
      float camScale = 1.0 + pow(u_travel, 1.85) * 9.5;

      // Subtle perspective lens curve as camera approaches portal
      float r2 = dot(centered, centered);
      vec2 lensed = centered * (1.0 - u_travel * 0.22 * r2);

      // Start centered at (0.5, 0.5), smoothly shift focal pivot toward Tree heart as camera approaches
      vec2 baseCenter = mix(vec2(0.5, 0.5), pivot, smoothstep(0.0, 0.45, u_travel));
      vec2 uv = baseCenter + lensed / camScale;

      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
      }

      float t = u_time;
      vec4 base = texture2D(u_tex, uv);

      // Wordmark & bottom text remain crisp at start, then drop away naturally as camera enters tree
      if (uv.y >= 0.535) {
        float textFade = 1.0 - smoothstep(0.10, 0.46, u_travel);
        gl_FragColor = vec4(base.rgb * textFade, 1.0);
        return;
      }

      // 1. AGNI — Upper-right fire
      float fireZone = ellipMask(uv, vec2(0.628, 0.308), vec2(0.118, 0.145));
      float fireWarmth = smoothstep(0.08, 0.36, base.r - base.b * 0.85);
      float tipStretch = smoothstep(0.51, 0.69, uv.x) * 0.5 + smoothstep(0.43, 0.18, uv.y) * 0.5;
      float fireMask = fireZone * (0.25 + 0.75 * tipStretch) * (0.3 + 0.7 * fireWarmth);
      float fn1 = fbm(vec2(uv.x * 26.0 - t * 0.9, uv.y * 22.0 + t * 2.35));
      float fn2 = fbm(vec2(uv.x * 48.0 - t * 1.4, uv.y * 38.0 + t * 3.55));
      float sway = sin(t * 2.4 + uv.y * 22.0 + uv.x * 12.0 + fn1 * 3.5);
      vec2 fireOffset = vec2((fn1 - 0.48) * 0.015 + sway * 0.004, (fn2 - 0.40) * 0.017) * fireMask;

      // 2. JAL — Upper-left water
      float waterZone = ellipMask(uv, vec2(0.340, 0.320), vec2(0.120, 0.135));
      float isCool = smoothstep(0.0, 0.18, base.b - base.r * 0.88);
      float waterMask = waterZone * isCool;
      float wWave = sin(uv.x * 38.0 + t * 1.8 - uv.y * 24.0) * 0.5 + 0.5;
      vec2 waterOffset = vec2((fbm(vec2(uv.x * 18.0 + t * 0.75, uv.y * 18.0)) - 0.5) * 0.005, (wWave - 0.5) * 0.004) * waterMask;

      // 3. VAYU — Lower-right air
      float airZone = ellipMask(uv, vec2(0.610, 0.455), vec2(0.110, 0.080));
      float notFire = 1.0 - smoothstep(0.15, 0.4, base.r - base.b);
      float airMask = airZone * notFire * smoothstep(0.08, 0.45, base.r + base.g + base.b);
      float airDrift = fbm(vec2(uv.x * 15.0 - t * 0.95, uv.y * 16.0 + t * 0.45)) - 0.5;
      vec2 airOffset = vec2(airDrift * 0.006, sin(t * 1.5 + uv.x * 18.0) * 0.003) * airMask;

      // 4. TREE CANOPY — Organic leaf breeze
      float canopyZone = ellipMask(uv, vec2(0.492, 0.240), vec2(0.155, 0.175));
      float isLeaf = smoothstep(0.02, 0.14, base.g - base.b * 1.1) * (1.0 - fireMask * 0.8) * (1.0 - waterMask * 0.8);
      vec2 canopyOffset = vec2(sin(t * 1.4 + uv.x * 16.0) * 0.0018, cos(t * 1.1 + uv.x * 12.0) * 0.001) * canopyZone * isLeaf;

      vec2 finalUv = clamp(uv + fireOffset + waterOffset + airOffset + canopyOffset, vec2(0.0), vec2(1.0));
      vec4 col = texture2D(u_tex, finalUv);

      // Flame internal heat glow
      if (fireMask > 0.01) {
        float corePulse = 0.78 + 0.55 * fn2;
        float coreMask = smoothstep(0.32, 0.9, col.r) * smoothstep(0.18, 0.72, col.g);
        col.rgb += vec3(1.0, 0.58, 0.14) * (fireMask * 0.28 * corePulse);
        col.rgb += vec3(1.0, 0.90, 0.52) * (fireMask * coreMask * 0.26 * corePulse);
      }
      if (waterMask > 0.01) {
        col.rgb += vec3(0.22, 0.80, 0.94) * (waterMask * wWave * 0.18);
      }
      if (airMask > 0.01) {
        float shimmer = 0.5 + 0.5 * sin(t * 1.8 + uv.x * 20.0 - uv.y * 12.0);
        col.rgb += vec3(0.84, 0.88, 0.94) * (airMask * shimmer * 0.11);
      }

      // Akash — Pulsing cosmic violet halo above crown
      float etherDist = length((uv - vec2(0.492, 0.145)) * vec2(1.0, 1.45));
      float etherAura = smoothstep(0.26, 0.04, etherDist) * (1.0 - smoothstep(0.12, 0.55, max(col.r, col.g)));
      float etherPulse = 0.5 + 0.5 * sin(t * 1.2);
      col.rgb += vec3(0.45, 0.24, 0.9) * (etherAura * (0.06 + 0.10 * etherPulse));

      // Root & heart golden energy pulse
      float rootDist = length((uv - vec2(0.492, 0.520)) * vec2(1.5, 1.0));
      col.rgb += vec3(1.0, 0.78, 0.34) * (smoothstep(0.11, 0.0, rootDist) * (0.12 + 0.16 * (0.5 + 0.5 * sin(t * 1.6))));

      // Portal aperture opening directly through the Tree centre during final camera plunge
      float centerDist = length(uv - pivot);
      float portalOpen = smoothstep(0.48, 0.98, u_travel);
      float portalRadius = portalOpen * 0.22;
      float portalRing = smoothstep(portalRadius + 0.055, portalRadius, centerDist) * smoothstep(max(0.0, portalRadius - 0.045), portalRadius, centerDist);
      float insidePortal = smoothstep(portalRadius + 0.01, max(0.0, portalRadius - 0.03), centerDist);

      col.rgb += vec3(1.0, 0.78, 0.38) * (portalRing * 0.75 * portalOpen);
      col.rgb = mix(col.rgb, vec3(0.06, 0.04, 0.08), insidePortal * portalOpen * 0.85);

      gl_FragColor = vec4(col.rgb, 1.0);
    }
  `;

  function compileShader(type, source) {
    if (!gl) return null;
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
    return s;
  }

  let program = null;
  let uTimeLoc = null;
  let uTravelLoc = null;
  let uScreenAspLoc = null;
  let uImgAspLoc = null;
  let texture = null;

  if (gl) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (vs && fs) {
      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.useProgram(program);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(program, "a_pos");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
        uTimeLoc = gl.getUniformLocation(program, "u_time");
        uTravelLoc = gl.getUniformLocation(program, "u_travel");
        uScreenAspLoc = gl.getUniformLocation(program, "u_screen_aspect");
        uImgAspLoc = gl.getUniformLocation(program, "u_img_aspect");
      } else {
        program = null;
      }
    }
  }

  // 3D Starfield & Elemental Vortex Particles
  const starCount = window.innerWidth < 768 ? 110 : 185;
  const stars3D = Array.from({ length: starCount }, () => ({
    x: (Math.random() - 0.5) * 2.2,
    y: (Math.random() - 0.5) * 1.8,
    z: 0.12 + Math.random() * 1.1,
    hue: ["#f5efe4", "#9d7bff", "#c88a4b", "#2ec4b6", "#ff7a2f"][Math.floor(Math.random() * 5)],
    size: 0.8 + Math.random() * 1.7
  }));

  // 5-Element particles attached to emblem zones initially, breaking outward in 3D space during fly-through
  const elementalMotes = [
    // Agni embers (upper right)
    ...Array.from({ length: 48 }, () => ({
      bx: 0.56 + Math.random() * 0.14,
      by: 0.21 + Math.random() * 0.19,
      z: 0.45 + Math.random() * 0.55,
      color: Math.random() > 0.4 ? "255,215,120" : "255,115,28",
      size: 1.2 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.045 + Math.random() * 0.055,
      dirY: -1
    })),
    // Jal droplets (upper left)
    ...Array.from({ length: 24 }, () => ({
      bx: 0.23 + Math.random() * 0.19,
      by: 0.21 + Math.random() * 0.20,
      z: 0.45 + Math.random() * 0.55,
      color: "100,230,245",
      size: 1.0 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.03,
      dirY: -0.35
    })),
    // Vayu silver motes (lower right)
    ...Array.from({ length: 20 }, () => ({
      bx: 0.53 + Math.random() * 0.17,
      by: 0.40 + Math.random() * 0.11,
      z: 0.45 + Math.random() * 0.55,
      color: "226,234,242",
      size: 1.0 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.025 + Math.random() * 0.03,
      dirY: -0.2
    })),
    // Prithvi gold dust (lower left)
    ...Array.from({ length: 18 }, () => ({
      bx: 0.28 + Math.random() * 0.16,
      by: 0.40 + Math.random() * 0.11,
      z: 0.45 + Math.random() * 0.55,
      color: "235,185,95",
      size: 1.0 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02,
      dirY: -0.6
    }))
  ];

  let w = 0;
  let h = 0;
  const imgAspect = 1024 / 682;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    glCanvas.width = Math.floor(w * dpr);
    glCanvas.height = Math.floor(h * dpr);
    fxCanvas.width = Math.floor(w * dpr);
    fxCanvas.height = Math.floor(h * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (gl) gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  }
  resize();
  window.addEventListener("resize", resize);

  const logoImg = new Image();
  logoImg.crossOrigin = "anonymous";

  let startTime = null;
  let lastNow = null;
  let rafId = null;
  let exiting = false;

  const HOLD_DURATION = prefersReduced ? 0.9 : 1.15;
  const TRAVEL_DURATION = prefersReduced ? 0.5 : 3.2;
  const TOTAL_DURATION = HOLD_DURATION + TRAVEL_DURATION; // ~4.35s before smooth fade-out -> ~4.85s complete arrival

  function finishIntro() {
    if (exiting) return;
    exiting = true;
    document.removeEventListener("keydown", onKey);
    overlay.classList.add("portal-exit");
    document.body.classList.remove("intro-locked");
    setTimeout(() => {
      if (rafId) cancelAnimationFrame(rafId);
      overlay.remove();
    }, 880);
  }

  function onKey(e) {
    if (e.key === "Escape") finishIntro();
  }
  document.addEventListener("keydown", onKey);

  // Map normalized emblem UV (u,v) into screen pixel coords matching GLSL camera projection
  function projectEmblemPoint(u, v, travel) {
    const pivotU = 0.492;
    const pivotV = 0.305;
    const camScale = 1.0 + Math.pow(travel, 1.85) * 9.5;
    const baseCenterU = 0.5 + (pivotU - 0.5) * Math.min(1, travel / 0.45);
    const baseCenterV = 0.5 + (pivotV - 0.5) * Math.min(1, travel / 0.45);

    let cxNorm = (u - baseCenterU) * camScale;
    let cyNorm = (v - baseCenterV) * camScale;

    cxNorm /= 1.08;
    cyNorm /= 1.08;

    const screenAspect = w / Math.max(1, h);
    if (screenAspect > imgAspect) {
      cxNorm /= screenAspect / imgAspect;
    } else {
      cyNorm /= imgAspect / screenAspect;
    }
    return {
      x: (cxNorm + 0.5) * w,
      y: (cyNorm + 0.5) * h
    };
  }

  function tick(now) {
    if (startTime === null) {
      startTime = now;
      lastNow = now;
    }
    const dt = Math.min(0.05, (now - lastNow) * 0.001);
    lastNow = now;
    const t = (now - startTime) * 0.001;

    const rawU = Math.max(0, Math.min(1, (t - HOLD_DURATION) / TRAVEL_DURATION));
    // Smooth accelerating camera dolly curve
    const travel = prefersReduced ? rawU : rawU * rawU * (1.85 - 0.85 * rawU);

    if (gl && program && texture) {
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTimeLoc, prefersReduced ? 0.0 : t);
      gl.uniform1f(uTravelLoc, travel);
      gl.uniform1f(uScreenAspLoc, w / Math.max(1, h));
      gl.uniform1f(uImgAspLoc, imgAspect);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    // Draw 3D starfield & flying elemental particles
    fxCtx.clearRect(0, 0, w, h);
    if (!prefersReduced) {
      const center = projectEmblemPoint(0.492, 0.305, travel);
      const starSpeed = 0.04 + Math.pow(travel, 1.5) * 1.85;

      for (const s of stars3D) {
        const prevZ = s.z;
        s.z -= dt * starSpeed;
        if (s.z <= 0.04) {
          s.z = 1.05 + Math.random() * 0.25;
          s.x = (Math.random() - 0.5) * 2.2;
          s.y = (Math.random() - 0.5) * 1.8;
          continue;
        }
        const scale = Math.min(w, h) * 0.55;
        const sx = center.x + (s.x / s.z) * scale;
        const sy = center.y + (s.y / s.z) * scale;
        const px = center.x + (s.x / prevZ) * scale;
        const py = center.y + (s.y / prevZ) * scale;
        const alpha = Math.min(0.9, (1.15 - s.z) * (0.25 + travel * 0.75));

        if (travel > 0.22) {
          fxCtx.strokeStyle = s.hue;
          fxCtx.globalAlpha = alpha * 0.7;
          fxCtx.lineWidth = s.size * (0.8 + travel * 0.8);
          fxCtx.beginPath();
          fxCtx.moveTo(px, py);
          fxCtx.lineTo(sx, sy);
          fxCtx.stroke();
        } else {
          fxCtx.fillStyle = s.hue;
          fxCtx.globalAlpha = alpha * 0.55;
          fxCtx.beginPath();
          fxCtx.arc(sx, sy, s.size * 0.8, 0, Math.PI * 2);
          fxCtx.fill();
        }
      }
      fxCtx.globalAlpha = 1;

      // Elemental motes breaking outward in 3D space as camera approaches
      for (const m of elementalMotes) {
        const drift = (t * m.speed + m.phase) % 0.16;
        const u = m.bx + Math.sin(t * 2.4 + m.phase) * 0.008;
        const v = m.by + drift * m.dirY;
        const pt = projectEmblemPoint(u, v, travel);
        const fade = Math.sin((drift / 0.16) * Math.PI);
        const flicker = 0.6 + 0.4 * Math.sin(t * 9.0 + m.phase);
        const sizeBoost = 1 + travel * 2.4;

        fxCtx.fillStyle = `rgba(${m.color}, ${fade * flicker * 0.88})`;
        fxCtx.beginPath();
        fxCtx.arc(pt.x, pt.y, m.size * sizeBoost, 0, Math.PI * 2);
        fxCtx.fill();
      }

      // Luminous central Tree-heart energy bloom as camera pierces the portal
      const heart = projectEmblemPoint(0.492, 0.305, travel);
      const bloomR = (0.04 + Math.pow(travel, 2.2) * 0.72) * Math.max(w, h);
      const bloomAlpha = 0.12 + Math.pow(travel, 2.0) * 0.65;
      const g = fxCtx.createRadialGradient(heart.x, heart.y, 2, heart.x, heart.y, bloomR);
      g.addColorStop(0, `rgba(255, 232, 165, ${bloomAlpha})`);
      g.addColorStop(0.35, `rgba(200, 138, 75, ${bloomAlpha * 0.52})`);
      g.addColorStop(0.7, `rgba(157, 123, 255, ${bloomAlpha * 0.22})`);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      fxCtx.fillStyle = g;
      fxCtx.beginPath();
      fxCtx.arc(heart.x, heart.y, bloomR, 0, Math.PI * 2);
      fxCtx.fill();
    }

    if (t >= TOTAL_DURATION) {
      finishIntro();
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  logoImg.onload = () => {
    if (gl && program) {
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, logoImg);
    }
    rafId = requestAnimationFrame(tick);
  };
  logoImg.onerror = () => {
    finishIntro();
  };
  logoImg.src = "assets/panchatatva-logo.jpg";
};
