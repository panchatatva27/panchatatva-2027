/**
 * Lightweight, reduced-motion-aware Canvas Engine for Panchatatva 2027.
 * Provides distinct motion languages for the Hero Portal and each of the Five Elements.
 */

window.PanchatatvaCanvas = (() => {
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isMobile = () => window.innerWidth < 768;

  function setupHiDPI(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: rect.width, h: rect.height };
  }

  function observeVisibility(canvas, onResize, onRenderFrame) {
    let rafId = null;
    let visible = true;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) onResize();
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => onResize());
      ro.observe(canvas);
    }

    function loop(t) {
      if (visible && !prefersReduced()) {
        onRenderFrame(t * 0.001);
      }
      rafId = requestAnimationFrame(loop);
    }

    onRenderFrame(0);
    if (!prefersReduced()) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }

  function initHeroCanvas(canvas) {
    if (!canvas) return;
    let state = setupHiDPI(canvas);
    const count = isMobile() ? 38 : 85;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.012,
      vy: -0.005 - Math.random() * 0.015,
      hue: Math.random() > 0.45 ? "200,138,75" : "157,123,255"
    }));

    const handleResize = () => {
      state = setupHiDPI(canvas);
    };
    window.addEventListener("resize", handleResize);

    observeVisibility(canvas, handleResize, (t) => {
      const { ctx, w, h } = state;
      ctx.clearRect(0, 0, w, h);

      // Sunlit desert horizon ambient glow
      const horizonGlow = ctx.createRadialGradient(w * 0.72, h * 0.72, 10, w * 0.72, h * 0.72, w * 0.45);
      horizonGlow.addColorStop(0, "rgba(200, 138, 75, 0.2)");
      horizonGlow.addColorStop(0.55, "rgba(157, 123, 255, 0.06)");
      horizonGlow.addColorStop(1, "rgba(6, 7, 12, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, w, h);

      // Distant mountain ridge (back layer)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.72);
      ctx.quadraticCurveTo(w * 0.18, h * 0.62, w * 0.4, h * 0.71);
      ctx.quadraticCurveTo(w * 0.65, h * 0.79, w * 0.86, h * 0.64);
      ctx.lineTo(w, h * 0.7);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = "rgba(38, 25, 16, 0.48)";
      ctx.fill();

      // Foreground desert dunes
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.81);
      ctx.quadraticCurveTo(w * 0.25, h * 0.74, w * 0.5, h * 0.82);
      ctx.quadraticCurveTo(w * 0.76, h * 0.89, w, h * 0.77);
      ctx.lineTo(w, h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, h * 0.72, 0, h);
      grad.addColorStop(0, "rgba(200, 138, 75, 0.22)");
      grad.addColorStop(1, "rgba(10, 8, 6, 0.96)");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Cosmic stars & drifting desert dust
      for (const p of particles) {
        p.x = (p.x + p.vx * 0.08 + 1) % 1;
        p.y = (p.y + p.vy * 0.08 + 1) % 1;
        const px = p.x * w;
        const py = p.y * h;
        const alpha = 0.25 + 0.45 * Math.sin(t * 1.3 + p.x * 12);
        ctx.fillStyle = `rgba(${p.hue}, ${Math.max(0.1, alpha)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function initElementCanvas(canvas, elementId, getExtraState) {
    if (!canvas) return;
    let state = setupHiDPI(canvas);
    const count = isMobile() ? 26 : 56;

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 1 + Math.random() * 2.8,
      speed: 0.2 + Math.random() * 0.8,
      phase: i * 0.47
    }));

    const handleResize = () => {
      state = setupHiDPI(canvas);
    };
    window.addEventListener("resize", handleResize);

    observeVisibility(canvas, handleResize, (t) => {
      const { ctx, w, h } = state;
      ctx.clearRect(0, 0, w, h);

      if (elementId === "prithvi") {
        // Geological strata & drifting sand grains
        for (let l = 0; l < 4; l++) {
          ctx.beginPath();
          const baseY = h * (0.62 + l * 0.09);
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 40) {
            const y = baseY + Math.sin(x * 0.008 + l + t * 0.25) * 14;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = `rgba(200, 138, 75, ${0.06 + l * 0.03})`;
          ctx.fill();
        }
        ctx.fillStyle = "rgba(229, 178, 120, 0.48)";
        for (const p of particles) {
          const px = ((p.x + t * 0.025 * p.speed) % 1) * w;
          const py = p.y * h + Math.sin(t + p.phase) * 6;
          ctx.fillRect(px, py, p.size, p.size * 0.8);
        }
      } else if (elementId === "jal") {
        // Flowing translucent teal waves
        for (let wv = 0; wv < 5; wv++) {
          ctx.beginPath();
          const yOff = h * (0.28 + wv * 0.14);
          for (let x = 0; x <= w; x += 24) {
            const y = yOff + Math.sin(x * 0.012 + t * (0.8 + wv * 0.12) + wv) * (16 + wv * 4);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(46, 196, 182, ${0.14 + wv * 0.04})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      } else if (elementId === "agni") {
        // Rising embers & glowing geometric spark core
        for (const p of particles) {
          const py = (1 - ((p.y + t * 0.07 * p.speed) % 1)) * h;
          const px = p.x * w + Math.sin(t * 2 + p.phase) * 18;
          ctx.fillStyle = `rgba(255, ${110 + Math.floor(p.speed * 90)}, 40, 0.55)`;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (elementId === "vayu") {
        // Weightless horizontal air currents & floating dust motes
        for (let s = 0; s < 6; s++) {
          const y = h * (0.15 + s * 0.14) + Math.sin(t * 0.5 + s) * 12;
          const grad = ctx.createLinearGradient(0, y, w, y);
          grad.addColorStop(0, "rgba(165, 196, 212, 0)");
          grad.addColorStop(0.5, "rgba(165, 196, 212, 0.14)");
          grad.addColorStop(1, "rgba(165, 196, 212, 0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(w * 0.33, y - 24, w * 0.66, y + 24, w, y);
          ctx.stroke();
        }
      } else if (elementId === "akash") {
        // Cosmic starfield & dynamic constellation beams
        for (const p of particles) {
          const alpha = 0.25 + 0.55 * Math.sin(t * 1.4 + p.phase);
          ctx.fillStyle = `rgba(196, 178, 255, ${Math.max(0.1, alpha)})`;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }

        const extra = getExtraState ? getExtraState() : { litCount: 5 };
        const cx = w * 0.72;
        const cy = h * 0.5;
        const radius = Math.min(w, h) * 0.28;
        const colors = ["#c88a4b", "#2ec4b6", "#ff7a2f", "#a5c4d4", "#9d7bff"];

        for (let i = 0; i < 5; i++) {
          const angle = -Math.PI / 2 + (i * Math.PI * 2) / 5 + t * 0.08;
          const nx = cx + Math.cos(angle) * radius;
          const ny = cy + Math.sin(angle) * radius;
          const isLit = i < extra.litCount;

          if (isLit) {
            ctx.strokeStyle = colors[i];
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(nx, ny);
            ctx.lineTo(cx, cy);
            ctx.stroke();
          }

          ctx.fillStyle = isLit ? colors[i] : "rgba(255,255,255,0.22)";
          ctx.beginPath();
          ctx.arc(nx, ny, isLit ? 6 : 4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Center venture bindu
        ctx.fillStyle = extra.litCount === 5 ? "#f5efe4" : "rgba(157,123,255,0.45)";
        ctx.beginPath();
        ctx.arc(cx, cy, extra.litCount === 5 ? 11 + Math.sin(t * 3) * 2 : 7, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  return { initHeroCanvas, initElementCanvas };
})();
