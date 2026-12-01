(function () {
  "use strict";
  const catalog = window.ZENITHA_CATALOG;
  const subjectsRoot = document.querySelector("#subjectGrid");
  const labsRoot = document.querySelector("#featuredLabs");
  if (!catalog || !subjectsRoot || !labsRoot) return;
  subjectsRoot.innerHTML = catalog.subjects.map((s, i) => `
    <a class="card subject-card" href="${s.href}">
      <div class="subject-top"><span class="subject-symbol">${s.symbol}</span><span class="tag">0${i + 1}</span></div>
      <div><h3>${s.name}</h3><p>${s.desc}</p></div>
    </a>`).join("");
  labsRoot.innerHTML = catalog.labs.filter(l => l.featured).map(l => `
    <article class="card lab-card">
      <div class="lab-art"><span class="art-symbol">${l.symbol}</span><span class="float-note" style="right:14px;top:14px">${l.level}</span></div>
      <div class="lab-body"><span class="tag">${catalog.subjects.find(s => s.id === l.subject)?.name || "探索实验"}</span><h3>${l.title}</h3><p>${l.desc}</p><a class="btn btn-quiet" href="${l.href}">进入实验 <span aria-hidden="true">↗</span></a></div>
    </article>`).join("");
})();
