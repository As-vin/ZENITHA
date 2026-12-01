(function () {
  "use strict";
  const params = new URLSearchParams(window.location.search);
  const id = document.body.dataset.subject || params.get("subject");
  const catalog = window.ZENITHA_CATALOG;
  if (!id || !catalog) return;
  const subject = catalog.subjects.find(s => s.id === id);
  if (!subject) return;
  const title = document.querySelector("[data-subject-title]");
  const eyebrow = document.querySelector("[data-subject-en]");
  const desc = document.querySelector("[data-subject-desc]");
  const root = document.querySelector("#subjectLabs");
  if (title) title.textContent = subject.name;
  if (eyebrow) eyebrow.textContent = subject.en;
  if (desc) desc.textContent = subject.desc;
  if (root) {
    const labs = catalog.labs.filter(l => l.subject === id);
    root.innerHTML = labs.map(l => `
      <article class="card lab-card">
        <div class="lab-art"><span class="art-symbol">${l.symbol}</span></div>
        <div class="lab-body"><span class="tag">${l.level}</span><h3>${l.title}</h3><p>${l.desc}</p><a class="btn ${l.featured ? "btn-primary" : ""}" href="${l.href}">${l.featured ? "开始探索" : "查看方向"} ↗</a></div>
      </article>`).join("");
  }
})();
