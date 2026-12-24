(() => {
  const $ = s => document.querySelector(s), C = window.SITE;
  const nav = $(".nav"), btn = $(".menu"), links = $("#links"), dlg = $("#case");
  const setMenu = open => { links.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Close" : "Menu"; document.body.style.overflow = open ? "hidden" : ""; };
  btn.onclick = () => setMenu(!links.classList.contains("open"));
  links.onclick = e => { if (e.target.closest("a")) setMenu(false); };
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width:769px)").addEventListener("change", () => setMenu(false));
  const scrolled = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", scrolled, { passive: true }); scrolled();
  if (C.availability) { $(".avail").textContent = C.availability; $(".avail").hidden = false; }
  if (C.behance) { $("#behance").href = C.behance; $("#behance").textContent = "Behance"; }
  document.querySelectorAll(".view").forEach(b => b.onclick = () => {
    const p = C.projects[b.dataset.project];
    if (p.url) return window.open(p.url, "_blank", "noopener");
    dlg.querySelector("h3").textContent = p.name;
    dlg.querySelector("p").textContent = "This is a self-initiated concept. A live preview has not been published yet.";
    dlg.showModal();
  });
})();
