/* MAESTRIA — mouvements complémentaires (sobres). À charger après main.js. */
(() => {
  const run = () => {
  if (!document.documentElement.classList.contains("motion") || !("IntersectionObserver" in window)) return;

  // Une photo masquée par clip-path n'a pas de surface visible : on observe son cadre.
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    (e.target._mimg || [e.target]).forEach(el => el.classList.add("in"));
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });

  /* Titres de section : chaque mot dans un masque */
  function splitWords(el) {
    let n = 0;
    const walk = node => {
      [...node.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const parts = c.textContent.split(/(\s+)/);
          if (!parts.some(p => p.trim())) return;
          const frag = document.createDocumentFragment();
          parts.forEach(p => {
            if (!p) return;
            if (!p.trim()) { frag.appendChild(document.createTextNode(p)); return; }
            const w = document.createElement("span"); w.className = "mw";
            const i = document.createElement("span"); i.className = "mw__i"; i.style.setProperty("--w", Math.min(n++, 14));
            i.textContent = p; w.appendChild(i); frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
      });
    };
    walk(el);
  }
  document.querySelectorAll("main h2").forEach(h => {
    if (h.closest(".hero, .page-head") || h.querySelector(".mw")) return;
    splitWords(h);
    h.classList.add("mwords");
    io.observe(h);
  });

  /* Photos de contenu */
  const skip = ".hero__media, .split__media, .page-head, .cta, .masthead, footer, .fiche-ov, [data-fiche]";
  document.querySelectorAll("main img").forEach(img => {
    if (img.closest(skip) || img.matches(".page-head__bg, .cta__bg")) return;
    img.classList.add("mimg");
    const box = img.parentElement;
    (box._mimg = box._mimg || []).push(img);
    io.observe(box);
  });

  /* Catalogue : animation au changement de filtre */
  const grid = document.querySelector(".grid4");
  if (grid) document.addEventListener("click", e => {
    if (!e.target.closest(".tabs4 button, [data-pole-link], .pole-nav a")) return;
    requestAnimationFrame(() => {
      let k = 0;
      grid.querySelectorAll(".tile").forEach(t => { if (!t.hidden) t.style.setProperty("--t", Math.min(k++, 9)); });
      grid.classList.remove("flt"); void grid.offsetWidth; grid.classList.add("flt");
    });
  });


  /* ---------- Niveau 2 ---------- */
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 7. Parallaxe des photos dans leur cadre
  const plx = [...document.querySelectorAll(".pole img, .tile__img img, .bx img")];
  plx.forEach(i => i.classList.add("plx"));

  // 10. Ligne de progression de la méthode
  const scores = [...document.querySelectorAll(".score")];
  scores.forEach(s => s.classList.add("tracking"));

  let raf = 0;
  const frame = () => {
    raf = 0;
    const vh = innerHeight;
    plx.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100 || img.closest("[hidden]")) return;
      const c = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1 environ
      img.style.setProperty("--ply", (Math.max(-1, Math.min(1, c)) * -22).toFixed(1) + "px");
    });
    scores.forEach(s => {
      const r = s.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      s.style.setProperty("--prog", p.toFixed(3));
      const steps = s.querySelectorAll(".score__step");
      steps.forEach((st, i) => st.classList.toggle("lit", p >= (i + 0.35) / steps.length));
    });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  frame();

  // 8. Bandeau de mots-clés (accueil, sous les chiffres)
  const stats = document.querySelector(".stats");
  if (stats && window.MAESTRIA && !document.querySelector(".marq")) {
    const words = ["Conseil", "Formation", "Accompagnement", ...MAESTRIA.poles.map(p => p.court)];
    const run1 = words.map(w => `<span>${w}</span>`).join("");
    const m = document.createElement("div");
    m.className = "marq"; m.setAttribute("aria-hidden", "true");
    m.innerHTML = `<div class="marq__track">${run1}${run1}</div>`;
    stats.after(m);
  }

  // 9. Halo doré sur les blocs sombres (souris uniquement)
  if (fine) {
    const isDark = el => {
      const m = getComputedStyle(el).backgroundColor.match(/\d+(\.\d+)?/g);
      if (!m || (m[3] !== undefined && +m[3] < 0.5)) return false;
      return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 < 0.25;
    };
    document.querySelectorAll("main section, main .bx, main .ans, main .offer").forEach(sec => {
      if (sec.closest(".has-spot") || !isDark(sec)) return;
      if (getComputedStyle(sec).position === "static") sec.style.position = "relative";
      sec.classList.add("has-spot");
      const sp = document.createElement("span"); sp.className = "spot"; sec.appendChild(sp);
      sec.addEventListener("pointermove", e => {
        const r = sec.getBoundingClientRect();
        sp.style.setProperty("--mx", (e.clientX - r.left) + "px");
        sp.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    // 11. Boutons aimantés
    document.querySelectorAll(".btn").forEach(b => {
      b.classList.add("is-mag");
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--bx", ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + "px");
        b.style.setProperty("--by", ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px");
      });
      b.addEventListener("pointerleave", () => { b.style.setProperty("--bx", "0px"); b.style.setProperty("--by", "0px"); });
    });
  }

  /* Départ de page : fondu court avant de changer de page */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return; // ancre sur la même page
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(() => { location.href = url.href; }, 230);
  });
  addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("is-leaving"); });
  };
  // Après les scripts de page (les pôles et cartes sont injectés après main.js)
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
