(function () {
  "use strict";
  const canvas = document.querySelector("#functionCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const aInput = document.querySelector("#paramA");
  const bInput = document.querySelector("#paramB");
  const cInput = document.querySelector("#paramC");
  const aValue = document.querySelector("#valueA");
  const bValue = document.querySelector("#valueB");
  const cValue = document.querySelector("#valueC");
  const equation = document.querySelector("#equation");
  const reset = document.querySelector("#resetExperiment");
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
    const a = Number(aInput.value), b = Number(bInput.value), c = Number(cInput.value);
    aValue.textContent = a.toFixed(1); bValue.textContent = b.toFixed(1); cValue.textContent = c.toFixed(1);
    equation.textContent = `y = ${a.toFixed(1)}(x ${b < 0 ? "+" : "−"} ${Math.abs(b).toFixed(1)})² ${c < 0 ? "−" : "+"} ${Math.abs(c).toFixed(1)}`;
    ctx.clearRect(0, 0, w, h);
    const unit = Math.min(w / 10, h / 7);
    const ox = w / 2, oy = h / 2;
    ctx.lineWidth = 1 * dpr();
    ctx.strokeStyle = "rgba(160,180,210,.12)";
    for (let x = ox % unit; x < w; x += unit) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = oy % unit; y < h; y += unit) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = "rgba(200,215,235,.5)";
    ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
    ctx.fillStyle = "rgba(200,215,235,.75)";
    ctx.font = `${12 * dpr()}px system-ui`;
    ctx.fillText("x", w - 18 * dpr(), oy - 8 * dpr()); ctx.fillText("y", ox + 8 * dpr(), 15 * dpr());
    ctx.beginPath();
    for (let px = 0; px <= w; px++) {
      const x = (px - ox) / unit;
      const y = a * Math.pow(x - b, 2) + c;
      const py = oy - y * unit;
      if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#79e2f2"; ctx.lineWidth = 2.5 * dpr(); ctx.shadowColor = "rgba(121,226,242,.4)"; ctx.shadowBlur = 12 * dpr(); ctx.stroke(); ctx.shadowBlur = 0;
    const vx = ox + b * unit, vy = oy - c * unit;
    ctx.beginPath(); ctx.arc(vx, vy, 4.5 * dpr(), 0, Math.PI * 2); ctx.fillStyle = "#c3b2ff"; ctx.fill();
  }
  [aInput, bInput, cInput].forEach(input => input.addEventListener("input", draw));
  reset.addEventListener("click", () => { aInput.value = "1"; bInput.value = "0"; cInput.value = "0"; draw(); });
  window.addEventListener("resize", resize);
  resize();
})();
