(function () {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const menuButton = $("#menuToggle");
  const navLinks = $("#navLinks");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }
  const themeButton = $("#themeToggle");
  const savedTheme = localStorage.getItem("zenitha-theme");
  if (savedTheme === "light") document.documentElement.classList.add("theme-light");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const isLight = document.documentElement.classList.toggle("theme-light");
      localStorage.setItem("zenitha-theme", isLight ? "light" : "dark");
      themeButton.textContent = isLight ? "☾ 深色" : "☼ 浅色";
      themeButton.setAttribute("aria-label", isLight ? "切换深色主题" : "切换浅色主题");
    });
    themeButton.textContent = document.documentElement.classList.contains("theme-light") ? "☾ 深色" : "☼ 浅色";
  }
  const search = $("#globalSearch");
  const results = $("#searchResults");
  if (search && results && window.ZENITHA_CATALOG) {
    const all = [
      ...window.ZENITHA_CATALOG.subjects.map(x => ({ title: x.name, desc: x.desc, href: x.href, type: "学科空间" })),
      ...window.ZENITHA_CATALOG.labs.map(x => ({ title: x.title, desc: x.desc, href: x.href, type: "知识实验" }))
    ];
    function render(query) {
      const q = query.trim().toLowerCase();
      if (!q) { results.classList.add("hidden"); results.innerHTML = ""; return; }
      const matches = all.filter(x => (x.title + " " + x.desc + " " + x.type).toLowerCase().includes(q)).slice(0, 6);
      results.innerHTML = matches.length ? matches.map(x => `<a class="search-result" href="${x.href}"><strong>${escapeHtml(x.title)}</strong><small>${escapeHtml(x.type)} · ${escapeHtml(x.desc)}</small></a>`).join("") : '<div class="empty-state">没有找到相关内容，试试“函数”“物理”或“波形”。</div>';
      results.classList.remove("hidden");
    }
    search.addEventListener("input", () => render(search.value));
    search.addEventListener("keydown", event => {
      if (event.key === "Escape") { results.classList.add("hidden"); search.blur(); }
      if (event.key === "Enter") {
        const first = results.querySelector("a");
        if (first) window.location.href = first.href;
      }
    });
    document.addEventListener("click", event => {
      if (!event.target.closest(".search-wrap")) results.classList.add("hidden");
    });
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }
  document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());
})();
