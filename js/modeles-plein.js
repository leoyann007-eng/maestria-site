/* Version « photo plein écran, translucide » : choix Encadrée / Plein écran, photo glissée sous l'en-tête */
(() => {
  const root = document.documentElement, KEY = "maestria-photo";
  const hdr = document.querySelector("header");
  const hero = [...document.querySelectorAll("section")].find(s => hdr && (hdr.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_FOLLOWING) && !s.closest("footer, .modal"));
  const pal = document.querySelector(".switch--pal");
  if (!hdr || !hero) return;

  const layout = () => {
    hero.style.marginTop = "";
    const bars = pal ? pal.getBoundingClientRect().bottom + scrollY : 0;
    root.style.setProperty("--mp-bars", Math.round(bars) + "px");
    if (!root.classList.contains("plein")) { root.style.setProperty("--mp-pull", "0px"); return; }
    const pull = Math.round(hero.getBoundingClientRect().top + scrollY - bars);
    if (pull > 0) hero.style.marginTop = -pull + "px";
    root.style.setProperty("--mp-pull", Math.max(pull, 0) + "px");
  };
  const over = () => hdr.classList.toggle("mp-over", root.classList.contains("plein") && hero.getBoundingClientRect().bottom > hdr.getBoundingClientRect().bottom + 10);
  const refresh = () => { layout(); over(); window.ScrollTrigger && ScrollTrigger.refresh(); };

  const set = v => {
    root.classList.toggle("plein", v === "plein");
    try { sessionStorage.setItem(KEY, v); } catch (e) {}
    document.querySelectorAll("[data-photo]").forEach(b => b.setAttribute("aria-pressed", b.dataset.photo === v));
    refresh();
  };
  document.querySelectorAll("[data-photo]").forEach(b => b.addEventListener("click", () => set(b.dataset.photo)));
  document.querySelectorAll("[data-photo]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.photo === "plein") === root.classList.contains("plein")));

  layout(); over();
  addEventListener("scroll", over, { passive: true });
  addEventListener("resize", () => { layout(); over(); });
  addEventListener("load", refresh);
  document.fonts && document.fonts.ready.then(refresh);
})();
