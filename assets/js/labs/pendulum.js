(function () {
  "use strict";
  const canvas = document.querySelector("#pendulumCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const lengthInput = document.querySelector("#length");
  const angleInput = document.querySelector("#angle");
  const lengthValue = document.querySelector("#lengthValue");
  const angleValue = document.querySelector("#angleValue");
  const periodValue = document.querySelector("#periodValue");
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
    const w = canvas.width, h = canvas.height, scale = dpr();
    if (!w || !h) return;
    const length = Number(lengthInput.value), maxAngle = Number(angleInput.value) * Math.PI / 180;
    lengthValue.textContent = `${length.toFixed(1)} m`;
    angleValue.textContent = `${angleInput.value}°`;
    periodValue.textContent = `${(2 * Math.PI * Math.sqrt(length / 9.81)).toFixed(2)} s`;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(160,180,210,.13)"; ctx.lineWidth = scale;
    for (let x = 0; x < w; x += 32 * scale) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 32 * scale) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    const pivotX = w * .5, pivotY = h * .16, drawLength = Math.min(h * .63, w * .36) * (length / 2);
    const theta = maxAngle * Math.sin(phase);
    const bobX = pivotX + drawLength * Math.sin(theta), bobY = pivotY + drawLength * Math.cos(theta);
    ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(bobX, bobY); ctx.strokeStyle = "#79e2f2"; ctx.lineWidth = 2.5 * scale; ctx.stroke();
    ctx.beginPath(); ctx.arc(pivotX, pivotY, 5 * scale, 0, Math.PI * 2); ctx.fillStyle = "#b8a1ff"; ctx.fill();
    ctx.beginPath(); ctx.arc(bobX, bobY, 15 * scale, 0, Math.PI * 2); ctx.fillStyle = "#79e2f2"; ctx.shadowColor = "rgba(121,226,242,.4)"; ctx.shadowBlur = 18 * scale; ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(184,161,255,.4)"; ctx.setLineDash([4 * scale, 5 * scale]); ctx.beginPath(); ctx.arc(pivotX, pivotY, drawLength, Math.PI / 2 - maxAngle, Math.PI / 2 + maxAngle); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "rgba(220,230,245,.72)"; ctx.font = `${12 * scale}px system-ui`; ctx.fillText("摆长 L", pivotX + 12 * scale, (pivotY + bobY) / 2);
  }
  function animate(now) {
    if (!running) return;
    if (now - lastTime > 30) { phase += .025; draw(); lastTime = now; }
    frame = requestAnimationFrame(animate);
  }
  [lengthInput, angleInput].forEach(el => el.addEventListener("input", draw));
  reset.addEventListener("click", () => { lengthInput.value = "1.5"; angleInput.value = "25"; phase = 0; draw(); });
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { running = false; cancelAnimationFrame(frame); }
    else if (!running) { running = true; lastTime = 0; frame = requestAnimationFrame(animate); }
  });
  resize(); frame = requestAnimationFrame(animate);
})();
