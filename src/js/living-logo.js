/**
 * PANCHATATVA 2027 — Living Tree-of-Elements Logo Engine
 * ---------------------------------------------------------------------------
 * Preserves the Tree-of-Elements artwork (assets/panchatatva-logo.jpg),
 * proportions, typography, and stationary camera while bringing all five forces
 * alive via WebGL FBM turbulence + Canvas2D additive embers, ripples, and ether:
 *
 * Regions strictly calibrated (normalized u,v on 1024x682):
 * - Water wave (Jal, upper-left):    (0.340, 0.320) — curling cyan wave & spray
 * - Earth rocks (Prithvi, lower-left): (0.365, 0.455) — rising antique-gold dust
 * - Fire flames (Agni, upper-right): (0.625, 0.315) — organic upward curls & embers
 * - Air wind (Vayu, lower-right):    (0.610, 0.455) — flowing silver wisps & motes
 * - Tree canopy & roots:             (0.492, 0.245 / 0.522) — gentle sap pulse & breeze
 * - Akash (Ether halo above crown):  (0.492, 0.140) — subtle pulsing violet starlight
 * - Wordmark & branding:             v >= 0.535     — 100% locked & untouched
 */

window.initLivingPanchatatvaLogo = (container, options = {}) => {
  if (!container) return null;

  const src = options.src || "assets/panchatatva-logo.jpg";
  const transparentBg = Boolean(options.transparentBg);
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  container.style.position = "relative";
  container.style.aspectRatio = "1024 / 682";
  container.style.overflow = "hidden";

  const glCanvas = document.createElement("canvas");
  const fxCanvas = document.createElement("canvas");
  [glCanvas, fxCanvas].forEach((c) => {
    c.style.position = "absolute";
    c.style.inset = "0";
    c.style.width = "100%";
    c.style.height = "100%";
    c.style.display = "block";
    c.style.pointerEvents = "none";
  });
  fxCanvas.style.mixBlendMode = "screen";

  container.innerHTML = "";
  container.appendChild(glCanvas);
  container.appendChild(fxCanvas);

  const fallbackImg = new Image();
  fallbackImg.crossOrigin = "anonymous";

  const gl =
    glCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false }) ||
    glCanvas.getContext("experimental-webgl", { alpha: true, antialias: true });

  const vsSource = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSource = `
    precision highp float;
    uniform sampler2D u_tex;
    uniform float u_time;
    uniform float u_transparent_bg;
    varying vec2 v_uv;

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
      vec2 uv = v_uv;
      vec4 base = texture2D(u_tex, uv);

      // Strictly freeze PANCHATATVA, 2027, tagline, and EDC • HITAM
      if (uv.y >= 0.535) {
        if (u_transparent_bg > 0.5) {
          float lumaT = max(base.r, max(base.g, base.b));
          float alphaT = smoothstep(0.025, 0.22, lumaT);
          gl_FragColor = vec4(base.rgb, alphaT);
        } else {
          gl_FragColor = base;
        }
        return;
      }

      float t = u_time;

      // 1. AGNI — Fire on upper-right (0.625, 0.315)
      float fireZone = ellipMask(uv, vec2(0.628, 0.308), vec2(0.118, 0.145));
      float fireWarmth = smoothstep(0.08, 0.36, base.r - base.b * 0.85);
      // Flame tips stretch outward-and-upward from branch base (~0.54, 0.39)
      float tipStretch = smoothstep(0.51, 0.69, uv.x) * 0.5 + smoothstep(0.43, 0.18, uv.y) * 0.5;
      float fireMask = fireZone * (0.25 + 0.75 * tipStretch) * (0.3 + 0.7 * fireWarmth);

      float fn1 = fbm(vec2(uv.x * 26.0 - t * 0.9, uv.y * 22.0 + t * 2.25));
      float fn2 = fbm(vec2(uv.x * 48.0 - t * 1.4, uv.y * 38.0 + t * 3.4));
      float sway = sin(t * 2.3 + uv.y * 22.0 + uv.x * 12.0 + fn1 * 3.5);
      vec2 fireOffset = vec2(
        (fn1 - 0.48) * 0.014 + sway * 0.004,
        (fn2 - 0.40) * 0.016
      ) * fireMask;

      // 2. JAL — Water wave on upper-left (0.340, 0.320)
      float waterZone = ellipMask(uv, vec2(0.340, 0.320), vec2(0.120, 0.135));
      float isCool = smoothstep(0.0, 0.18, base.b - base.r * 0.88);
      float waterMask = waterZone * isCool;
      float wWave = sin(uv.x * 38.0 + t * 1.7 - uv.y * 24.0) * 0.5 + 0.5;
      vec2 waterOffset = vec2(
        (fbm(vec2(uv.x * 18.0 + t * 0.7, uv.y * 18.0)) - 0.5) * 0.0045,
        (wWave - 0.5) * 0.0038
      ) * waterMask;

      // 3. VAYU — Air wind on lower-right (0.610, 0.455)
      float airZone = ellipMask(uv, vec2(0.610, 0.455), vec2(0.110, 0.080));
      float notFire = 1.0 - smoothstep(0.15, 0.4, base.r - base.b);
      float airMask = airZone * notFire * smoothstep(0.08, 0.45, base.r + base.g + base.b);
      float airDrift = fbm(vec2(uv.x * 15.0 - t * 0.9, uv.y * 16.0 + t * 0.4)) - 0.5;
      vec2 airOffset = vec2(airDrift * 0.0055, sin(t * 1.4 + uv.x * 18.0) * 0.0028) * airMask;

      // 4. TREE CANOPY — Gentle organic breeze shimmer on emerald-gold leaves
      float canopyZone = ellipMask(uv, vec2(0.492, 0.240), vec2(0.155, 0.175));
      float isLeaf = smoothstep(0.02, 0.14, base.g - base.b * 1.1) * (1.0 - fireMask * 0.8) * (1.0 - waterMask * 0.8);
      float leafBreeze = sin(t * 1.35 + uv.x * 16.0 + uv.y * 10.0);
      vec2 canopyOffset = vec2(leafBreeze * 0.0018, cos(t * 1.1 + uv.x * 12.0) * 0.0010) * canopyZone * isLeaf;

      vec2 finalUv = clamp(uv + fireOffset + waterOffset + airOffset + canopyOffset, vec2(0.0), vec2(1.0));
      vec4 col = texture2D(u_tex, finalUv);

      // Internal Fire Core Heat Modulation (brighter golden cores, dark orange edges)
      if (fireMask > 0.01) {
        float corePulse = 0.78 + 0.52 * fn2;
        float coreMask = smoothstep(0.32, 0.9, col.r) * smoothstep(0.18, 0.72, col.g);
        col.rgb += vec3(1.0, 0.58, 0.14) * (fireMask * 0.25 * corePulse);
        col.rgb += vec3(1.0, 0.90, 0.52) * (fireMask * coreMask * 0.24 * corePulse);
      }

      // Water Specular Ripple Highlight
      if (waterMask > 0.01) {
        col.rgb += vec3(0.22, 0.80, 0.94) * (waterMask * wWave * 0.16);
      }

      // Air Soft Silver Shimmer
      if (airMask > 0.01) {
        float shimmer = 0.5 + 0.5 * sin(t * 1.7 + uv.x * 20.0 - uv.y * 12.0);
        col.rgb += vec3(0.84, 0.88, 0.94) * (airMask * shimmer * 0.10);
      }

      // Akash — Subtle slowly pulsing violet ether aura above tree canopy
      float etherDist = length((uv - vec2(0.492, 0.145)) * vec2(1.0, 1.45));
      float etherAura = smoothstep(0.26, 0.04, etherDist) * (1.0 - smoothstep(0.12, 0.55, max(col.r, col.g)));
      float etherPulse = 0.5 + 0.5 * sin(t * 1.05);
      col.rgb += vec3(0.42, 0.22, 0.85) * (etherAura * (0.05 + 0.09 * etherPulse));

      // Central Root-to-Trunk Golden Light Pulse (root base ~ 0.492, 0.520)
      float rootDist = length((uv - vec2(0.492, 0.520)) * vec2(1.5, 1.0));
      float centralPulse = 0.5 + 0.5 * sin(t * 1.45);
      float rootHalo = smoothstep(0.11, 0.0, rootDist);
      col.rgb += vec3(1.0, 0.78, 0.34) * (rootHalo * (0.10 + 0.16 * centralPulse));

      if (u_transparent_bg > 0.5) {
        float luma = max(col.r, max(col.g, col.b));
        float edgeFade = smoothstep(0.0, 0.08, uv.x) * smoothstep(1.0, 0.92, uv.x) * smoothstep(0.0, 0.08, uv.y) * smoothstep(1.0, 0.92, uv.y);
        float alpha = smoothstep(0.025, 0.22, luma) * edgeFade;
        gl_FragColor = vec4(col.rgb, alpha);
      } else {
        gl_FragColor = col;
      }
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
  let uTransparentLoc = null;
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
        uTransparentLoc = gl.getUniformLocation(program, "u_transparent_bg");
      } else {
        program = null;
      }
    }
  }

  // Particle systems calibrated to Tree-of-Elements regions
  // 1. Fire embers rising from upper-right flame crest (x: 0.55..0.71, y: 0.19..0.41)
  const embers = Array.from({ length: 62 }, () => ({
    x: 0.555 + Math.random() * 0.145,
    y: 0.21 + Math.random() * 0.19,
    vy: 0.036 + Math.random() * 0.058,
    vx: 0.008 + Math.random() * 0.018,
    size: 0.9 + Math.random() * 2.1,
    phase: Math.random() * Math.PI * 2,
    hot: Math.random() > 0.42
  }));

  // Volumetric flame tongues on upper-right flame body
  const flameTongues = Array.from({ length: 14 }, (_, i) => ({
    x: 0.575 + (i % 5) * 0.028 + (Math.random() - 0.5) * 0.018,
    y: 0.245 + (i % 3) * 0.042,
    w: 0.018 + Math.random() * 0.022,
    h: 0.045 + Math.random() * 0.058,
    speed: 0.85 + Math.random() * 1.4,
    phase: i * 0.72
  }));

  // 2. Water spray highlights on upper-left wave (x: 0.22..0.42, y: 0.20..0.41)
  const waterSparkles = Array.from({ length: 20 }, () => ({
    x: 0.225 + Math.random() * 0.195,
    y: 0.205 + Math.random() * 0.205,
    r: 0.8 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2,
    speed: 0.75 + Math.random() * 0.9
  }));

  // 3. Air delicate drifting silver particles on lower-right wind (x: 0.53..0.71, y: 0.39..0.51)
  const airParticles = Array.from({ length: 24 }, () => ({
    x: 0.53 + Math.random() * 0.17,
    y: 0.40 + Math.random() * 0.11,
    vx: 0.012 + Math.random() * 0.022,
    r: 0.8 + Math.random() * 1.5,
    phase: Math.random() * Math.PI * 2
  }));

  // 4. Earth occasional golden dust particles above lower-left boulders (x: 0.27..0.45, y: 0.40..0.51)
  const earthDust = Array.from({ length: 16 }, () => ({
    x: 0.275 + Math.random() * 0.17,
    y: 0.40 + Math.random() * 0.11,
    vy: 0.006 + Math.random() * 0.012,
    r: 0.9 + Math.random() * 1.7,
    phase: Math.random() * Math.PI * 2
  }));

  // 5. Akash subtle cosmic starlight around upper canopy halo (x: 0.33..0.66, y: 0.05..0.22)
  const etherStars = Array.from({ length: 20 }, () => ({
    x: 0.33 + Math.random() * 0.33,
    y: 0.055 + Math.random() * 0.155,
    r: 0.65 + Math.random() * 1.35,
    phase: Math.random() * Math.PI * 2
  }));

  let w = 0;
  let h = 0;
  const fxCtx = fxCanvas.getContext("2d");

  function syncSizes() {
    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    glCanvas.width = Math.floor(w * dpr);
    glCanvas.height = Math.floor(h * dpr);
    fxCanvas.width = Math.floor(w * dpr);
    fxCanvas.height = Math.floor(h * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (gl) gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  }

  syncSizes();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(syncSizes).observe(container);
  }
  window.addEventListener("resize", syncSizes);

  let loaded = false;
  let visible = true;
  let rafId = null;

  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);
  }

  function renderFrame(now) {
    const t = now * 0.001;
    if (loaded && visible) {
      if (gl && program && texture) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uTimeLoc, prefersReduced ? 0.0 : t);
        gl.uniform1f(uTransparentLoc, transparentBg ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        const g2 = glCanvas.getContext("2d");
        if (g2) g2.drawImage(fallbackImg, 0, 0, glCanvas.width, glCanvas.height);
      }

      fxCtx.clearRect(0, 0, w, h);
      if (!prefersReduced) {
        // 1. Volumetric organic flame tongues on upper-right Agni
        for (const fl of flameTongues) {
          const driftX = Math.sin(t * fl.speed + fl.phase) * 0.011;
          const stretch = 0.85 + 0.28 * Math.sin(t * (fl.speed * 1.4) + fl.phase);
          const cx = (fl.x + driftX) * w;
          const cy = (fl.y - ((t * 0.036 * fl.speed) % 0.055)) * h;
          const rx = fl.w * w;
          const ry = fl.h * h * stretch;
          fxCtx.save();
          fxCtx.translate(cx, cy);
          fxCtx.rotate(0.32 + driftX * 5);
          fxCtx.scale(rx / ry, 1);
          const grad = fxCtx.createRadialGradient(0, 0, ry * 0.06, 0, 0, ry);
          grad.addColorStop(0, "rgba(255, 224, 130, 0.20)");
          grad.addColorStop(0.45, "rgba(255, 118, 24, 0.12)");
          grad.addColorStop(1, "rgba(180, 40, 0, 0)");
          fxCtx.fillStyle = grad;
          fxCtx.beginPath();
          fxCtx.arc(0, 0, ry, 0, Math.PI * 2);
          fxCtx.fill();
          fxCtx.restore();
        }

        // 2. Rising glowing embers from upper-right flames
        for (const e of embers) {
          const life = (e.y - ((t * e.vy + e.phase) % 0.22));
          const ey = life < 0.09 ? life + 0.22 : life;
          const normH = Math.max(0, Math.min(1, (0.41 - ey) / 0.24));
          const fade = Math.sin(normH * Math.PI);
          const ex = (e.x + Math.sin(t * 2.5 + e.phase) * 0.012 + e.vx * normH) * w;
          const py = ey * h;
          const flicker = 0.55 + 0.45 * Math.sin(t * 11.0 + e.phase);
          fxCtx.fillStyle = e.hot
            ? `rgba(255, 225, 135, ${fade * flicker * 0.92})`
            : `rgba(255, 128, 32, ${fade * flicker * 0.85})`;
          fxCtx.beginPath();
          fxCtx.arc(ex, py, e.size * (1 - normH * 0.35), 0, Math.PI * 2);
          fxCtx.fill();
        }

        // 3. Water subtle spray & ripple highlights
        for (const ws of waterSparkles) {
          const alpha = Math.max(0, Math.sin(t * ws.speed + ws.phase)) * 0.55;
          fxCtx.fillStyle = `rgba(110, 232, 245, ${alpha})`;
          fxCtx.beginPath();
          fxCtx.arc(
            (ws.x + Math.sin(t * 0.9 + ws.phase) * 0.005) * w,
            (ws.y + Math.cos(t * 0.8 + ws.phase) * 0.005) * h,
            ws.r,
            0,
            Math.PI * 2
          );
          fxCtx.fill();
        }

        // 4. Air delicate drifting silver particles
        for (const ap of airParticles) {
          const px = (0.53 + ((ap.x - 0.53 + t * ap.vx) % 0.19)) * w;
          const py = (ap.y - Math.sin(t * 1.2 + ap.phase) * 0.012) * h;
          const alpha = 0.18 + 0.36 * (0.5 + 0.5 * Math.sin(t * 1.8 + ap.phase));
          fxCtx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
          fxCtx.beginPath();
          fxCtx.arc(px, py, ap.r, 0, Math.PI * 2);
          fxCtx.fill();
        }

        // 5. Earth occasional glowing golden dust particles
        for (const ed of earthDust) {
          const py = (0.51 - ((0.51 - ed.y + t * ed.vy) % 0.11)) * h;
          const alpha = Math.max(0, Math.sin(t * 1.1 + ed.phase)) * 0.52;
          fxCtx.fillStyle = `rgba(235, 185, 95, ${alpha})`;
          fxCtx.beginPath();
          fxCtx.arc((ed.x + Math.sin(t * 0.6 + ed.phase) * 0.004) * w, py, ed.r, 0, Math.PI * 2);
          fxCtx.fill();
        }

        // 6. Akash subtle violet pulse & twinkling starlight around canopy crown
        const violetPulse = 0.05 + 0.06 * (0.5 + 0.5 * Math.sin(t * 1.05));
        const eg = fxCtx.createRadialGradient(w * 0.492, h * 0.145, 2, w * 0.492, h * 0.145, w * 0.18);
        eg.addColorStop(0, `rgba(175, 110, 255, ${violetPulse})`);
        eg.addColorStop(1, "rgba(175, 110, 255, 0)");
        fxCtx.fillStyle = eg;
        fxCtx.beginPath();
        fxCtx.arc(w * 0.492, h * 0.145, w * 0.18, 0, Math.PI * 2);
        fxCtx.fill();

        for (const st of etherStars) {
          const alpha = Math.max(0.04, Math.sin(t * 1.5 + st.phase)) * 0.58;
          fxCtx.fillStyle = `rgba(218, 195, 255, ${alpha})`;
          fxCtx.beginPath();
          fxCtx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
          fxCtx.fill();
        }

        // 7. Central root golden light gentle pulse at (0.492, 0.520)
        const cPulse = 0.14 + 0.14 * (0.5 + 0.5 * Math.sin(t * 1.45));
        const cg = fxCtx.createRadialGradient(w * 0.492, h * 0.520, 1, w * 0.492, h * 0.520, w * 0.065);
        cg.addColorStop(0, `rgba(255, 224, 150, ${cPulse * 1.4})`);
        cg.addColorStop(0.45, `rgba(224, 158, 56, ${cPulse * 0.65})`);
        cg.addColorStop(1, "rgba(224, 158, 56, 0)");
        fxCtx.fillStyle = cg;
        fxCtx.beginPath();
        fxCtx.arc(w * 0.492, h * 0.520, w * 0.065, 0, Math.PI * 2);
        fxCtx.fill();
      }
    }
    rafId = requestAnimationFrame(renderFrame);
  }

  fallbackImg.onload = () => {
    if (gl && program) {
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fallbackImg);
    }
    loaded = true;
    rafId = requestAnimationFrame(renderFrame);
  };
  fallbackImg.src = src;

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
};
