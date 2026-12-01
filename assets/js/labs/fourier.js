(function () {
  "use strict";
  const canvas = document.querySelector("#fourierCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const terms = document.querySelector("#terms");
  const speed = document.querySelector("#speed");
  const termsValue = document.querySelector("#termsValue");
  const speedValue = document.querySelector("#speedValue");
  const reset = document.querySelector("#resetExperiment");
  let phase = 0, frame = 0, lastTime = 0, running = true;
  const dpr = () => Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(rect.width * dpr());
    canvas.height = Math.round(rect.height * dpr());
    draw();
  }
  function draw() {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    const scale = dpr(), count = Number(terms.value), rate = Number(speed.value);
    termsValue.textContent = `${count} 项`; speedValue.textContent = `${rate.toFixed(1)}×`;
    ctx.clearRect(0, 0, w, h);
    const left = w * .29, cy = h * .49, radius = Math.min(h * .32, w * .13);
    ctx.strokeStyle = "rgba(160,180,210,.13)"; ctx.lineWidth = scale;
    for (let x = 0; x < w; x += 32 * scale) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 32 * scale) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    let x = left, y = cy;
    for (let n = 1; n <= count; n++) {
      const harmonic = 2 * n - 1;
      const r = radius * 4 / (Math.PI * harmonic);
      const angle = phase * harmonic * 2 + Math.PI / 2;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = `rgba(121,226,242,${Math.max(.12, .55 - n * .025)})`; ctx.lineWidth = scale; ctx.stroke();
      const nx = x + r * Math.cos(angle), ny = y - r * Math.sin(angle);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.strokeStyle = "rgba(184,161,255,.75)"; ctx.stroke();
      ctx.beginPath(); ctx.arc(nx, ny, 2.3 * scale, 0, Math.PI * 2); ctx.fillStyle = "#b8a1ff"; ctx.fill();
      x = nx; y = ny;
    }
    const traceX = w * .59;
    ctx.beginPath(); ctx.moveTo(traceX, 16 * scale);
    const traceW = w - traceX - 14 * scale;
    for (let px = 0; px <= traceW; px += 2 * scale) {
      const t = (px / traceW) * Math.PI * 2;
      let sum = 0;
      for (let n = 1; n <= count; n++) sum += Math.sin((2 * n - 1) * t) / (2 * n - 1);
      const yy = h * .49 - (sum * 4 / Math.PI) * h * .27;
      if (px === 0) ctx.moveTo(traceX + px, yy); else ctx.lineTo(traceX + px, yy);
    }
    ctx.strokeStyle = "#79e2f2"; ctx.lineWidth = 2.2 * scale; ctx.shadowColor = "rgba(121,226,242,.45)"; ctx.shadowBlur = 10 * scale; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(220,230,245,.72)"; ctx.font = `${12 * scale}px system-ui`;
    ctx.fillText("旋转向量叠加", 14 * scale, 22 * scale); ctx.fillText("近似方波", traceX, 22 * scale);
  }
  function animate(now) {
    if (!running) return;
    if (now - lastTime > 32) {
      phase += 0.008 * Number(speed.value);
      draw(); lastTime = now;
    }
    frame = requestAnimationFrame(animate);
  }
  [terms, speed].forEach(el => el.addEventListener("input", draw));
  reset.addEventListener("click", () => { terms.value = "5"; speed.value = "1"; phase = 0; draw(); });
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { running = false; cancelAnimationFrame(frame); }
    else if (!running) { running = true; lastTime = 0; frame = requestAnimationFrame(animate); }
  });
  resize(); frame = requestAnimationFrame(animate);
})();
