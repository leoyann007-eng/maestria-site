/* MAESTRIA — mise en page commune, portée interactive, catalogue */
(function () {
  const D = window.MAESTRIA;
  const page = document.body.dataset.page || "";
  document.documentElement.dataset.palette = D.palette;

  /* ---------- Logo validé : le M en cordes (variante 2, fond brun foncé) ---------- */
  const markEbene = `<svg class="brand__mark" viewBox="0 0 1850 1850" aria-hidden="true">
      <rect width="1850" height="1850" rx="150" fill="#3A200F"/>
      <path transform="translate(351 288)" fill="#FFD983" d="M0 0 0 1273 0 1274 30 1274 30 1 30 0ZM80 0 80 1273 80 1274 110 1274 109 1 109 0ZM160 0 160 1273 160 1274 189 1274 189 1 189 0ZM240 131 240 1273 240 1274 269 1274 269 132 269 131ZM320 243 320 1273 320 1274 325 1274 349 1222 349 244 349 243ZM400 339 399 1109 399 1110 400 1110 429 1047 429 340 429 339ZM428 1163 399 1228 399 1273 399 1274 429 1274 429 1164 429 1163ZM480 409 479 934 479 935 480 935 509 872 509 410 509 409ZM508 984 479 1049 480 1101 480 1102 509 1102 509 985 509 984ZM479 1144 479 1273 479 1274 509 1274 509 1145 509 1144ZM559 771 559 1101 559 1102 589 1102 589 772 589 771ZM559 1144 559 1273 559 1274 589 1274 589 1145 589 1144ZM639 409 639 871 668 934 668 935 669 935 668 410 668 409ZM639 986 639 1101 639 1102 668 1102 669 1052 640 987 640 986ZM639 1144 639 1273 639 1274 669 1274 669 1145 669 1144ZM719 339 719 1046 748 1109 748 1110 749 1110 748 340 748 339ZM719 1165 719 1273 719 1274 749 1274 749 1230 720 1166 720 1165ZM799 243 799 1221 823 1273 823 1274 828 1274 828 244 828 243ZM879 131 879 1273 879 1274 908 1274 908 132 908 131ZM959 0 958 1273 958 1274 988 1274 988 1 988 0ZM1039 0 1038 1273 1038 1274 1068 1274 1068 1 1068 0ZM1118 0 1118 1273 1118 1274 1148 1274 1148 1 1148 0Z"/></svg>`;
  /* Variante cacao : le même M, en or métallisé (logo validé, page 2) */
  const markCacao = `<svg class="brand__mark" viewBox="0 0 1850 1850" aria-hidden="true">
      <defs><linearGradient id="or-cacao" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="79.86" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="#AF8727"/><stop offset=".18" stop-color="#F6EE89"/><stop offset=".37" stop-color="#EDC968"/><stop offset="1" stop-color="#EDC968"/></linearGradient></defs><rect width="1850" height="1850" rx="150" fill="#3A200F"/><path transform="translate(351 288)" fill="url(#or-cacao)" d="M4 0 0 1 0 1274 0 1275 30 1275 29 1 29 0ZM83 0 80 1 80 1274 80 1275 110 1275 109 1 109 0ZM163 0 160 1 160 1274 160 1275 189 1275 189 1 189 0ZM239 132 239 1274 239 1275 269 1275 269 133 269 132ZM319 243 319 1274 319 1275 325 1275 349 1223 349 244 349 243ZM403 339 399 340 399 1109 399 1110 400 1110 429 1047 429 340 429 339ZM428 1162 399 1227 399 1274 399 1275 429 1275 429 1163 429 1162ZM479 410 479 934 479 935 480 935 509 872 509 411 509 410ZM508 984 479 1049 479 1101 479 1102 509 1102 509 985 509 984ZM479 1144 479 1274 479 1275 509 1275 509 1145 509 1144ZM563 771 559 772 559 1101 559 1102 589 1102 588 772 588 771ZM559 1144 559 1274 559 1275 589 1275 589 1145 589 1144ZM639 410 639 873 668 935 668 936 669 936 669 411 669 410ZM639 987 639 1101 639 1102 669 1102 669 1052 640 988 640 987ZM639 1144 639 1274 639 1275 669 1275 669 1145 669 1144ZM722 339 719 340 719 1048 747 1109 747 1110 748 1110 748 340 748 339ZM719 1165 719 1274 719 1275 748 1275 748 1229 720 1166 720 1165ZM799 243 798 1220 823 1274 823 1275 828 1275 828 244 828 243ZM878 132 878 1274 878 1275 908 1275 908 133 908 132ZM962 0 958 1 958 1274 958 1275 988 1275 988 1 988 0ZM1042 0 1038 1 1038 1274 1038 1275 1068 1275 1067 1 1067 0ZM1122 0 1118 1 1118 1274 1118 1275 1148 1275 1147 1 1147 0Z"/></svg>`;
  const mark = D.palette === "cacao" ? markCacao : markEbene;
  if (D.palette === "cacao") document.querySelectorAll('link[rel="icon"]').forEach(l => { l.href = "img/favicon-cacao.svg"; });
  const brand = `<a class="brand" href="index.html" aria-label="MAESTRIA, accueil">${mark}
      <span><span class="brand__name">MAESTRIA</span><span class="brand__tag">L’expertise en culture de service</span></span></a>`;

  const links = [
    ["cabinet", "cabinet.html", "Le cabinet"],
    ["fondatrice", "fondatrice.html", "La fondatrice"],
    ["formations", "formations.html", "Formations"],
    ["conseil", "conseil.html", "Conseil & accompagnement"],
    ["contact", "contact.html", "Contact"]
  ];

  const header = document.querySelector("[data-header]");
  if (header) {
    header.outerHTML = `
    <a class="skip" href="#contenu">Aller au contenu</a>
    <header class="masthead">
      <div class="masthead__top"><div class="wrap">
        <span>Conseil · Formation · Accompagnement en <b>culture de service</b></span>
        <span>${[D.contact.telephone, D.contact.email].filter(v => !v.includes("[")).join(" · ") || "Abidjan, Côte d’Ivoire"}</span>
      </div></div>
      <div class="wrap masthead__bar">
        ${brand}
        <button class="nav-toggle sc" aria-expanded="false" aria-controls="nav">Menu</button>
        <nav class="nav" id="nav" aria-label="Navigation principale">
          ${links.map(([id, href, t]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
          <a class="btn" href="contact.html">Demander un rendez-vous <span class="arr">→</span></a>
        </nav>
      </div>
    </header>`;
    const t = document.querySelector(".nav-toggle"), n = document.getElementById("nav");
    t.addEventListener("click", () => {
      const o = n.classList.toggle("open");
      t.setAttribute("aria-expanded", o);
      t.textContent = o ? "Fermer" : "Menu";
    });
  }

  const footer = document.querySelector("[data-footer]");
  if (footer) {
    const c = D.contact;
    footer.outerHTML = `
    <footer class="footer"><div class="wrap">
      <div class="footer__grid">
        <div>${brand}
          <p class="footer__motto">Transformer les personnes.<br>Élever les organisations.<br>Faire grandir la société.</p></div>
        <div><h4>Le cabinet</h4><ul>
          <li><a href="cabinet.html">Vision et valeurs</a></li>
          <li><a href="fondatrice.html">La fondatrice</a></li>
          <li><a href="cabinet.html#methode">Notre méthode</a></li></ul></div>
        <div><h4>Offres</h4><ul>
          ${D.poles.map(p => `<li><a href="formations.html#pole-${p.id}">${p.court}</a></li>`).join("")}
          <li><a href="conseil.html">Conseil & audit</a></li></ul></div>
        <div><h4>Contact</h4><ul>
          ${[c.telephone, c.email, c.adresse].filter(v => !v.includes("[à compléter]")).map(v => `<li>${v.replace(" [à préciser]", "")}</li>`).join("")}
          <li><a href="contact.html">Écrire au cabinet →</a></li></ul></div>
      </div>
      <div class="footer__base"><span>© ${new Date().getFullYear()} MAESTRIA — Cabinet de conseil, de formation et d’accompagnement</span>
        <span>Bâtir une Afrique du service bien fait. · Photos : Unsplash</span></div>
    </div></footer>`;
  }

  /* ---------- Portée interactive (cordes pincées) ---------- */
  const svg = document.querySelector(".overture__staff");
  if (svg) {
    const NS = "http://www.w3.org/2000/svg";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, strings = [];
    function build() {
      const r = svg.getBoundingClientRect();
      W = r.width; H = r.height;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.innerHTML = "";
      strings = [];
      const gap = Math.max(10, Math.min(16, H / 9));
      const staves = [(H - 4 * gap) / 2];
      staves.forEach(top => {
        for (let i = 0; i < 5; i++) {
          const y = top + i * gap;
          const p = document.createElementNS(NS, "path");
          p.setAttribute("d", `M0 ${y} L${W} ${y}`);
          svg.appendChild(p);
          strings.push({ el: p, y, amp: 0, x: W / 2, t: 0 });
        }
      });
    }
    build();
    addEventListener("resize", build);

    let lastY = null, raf = null;
    function tick() {
      let active = false;
      strings.forEach(s => {
        if (s.amp > 0.15) {
          active = true;
          s.t += 1;
          const a = s.amp * Math.sin(s.t * 0.55);
          s.amp *= 0.94;
          s.el.setAttribute("d", `M0 ${s.y} Q${s.x} ${s.y + a * 2} ${W} ${s.y}`);
          s.el.classList.add("plucked");
        } else if (s.amp) {
          s.amp = 0;
          s.el.setAttribute("d", `M0 ${s.y} L${W} ${s.y}`);
          s.el.classList.remove("plucked");
        }
      });
      raf = active ? requestAnimationFrame(tick) : null;
    }
    function move(e) {
      const r = svg.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (lastY !== null) {
        strings.forEach(s => {
          if ((lastY - s.y) * (y - s.y) < 0) {
            s.amp = Math.min(14, 4 + Math.abs(y - lastY) * 0.6);
            s.x = x; s.t = 0;
          }
        });
        if (!raf) raf = requestAnimationFrame(tick);
      }
      lastY = y;
    }
    if (!reduce) {
      svg.parentElement.addEventListener("pointermove", move);
      svg.parentElement.addEventListener("pointerleave", () => (lastY = null));
      // petite ouverture : on pince chaque corde à tour de rôle
      strings.forEach((s, i) => setTimeout(() => {
        s.amp = 6; s.x = W * (0.2 + 0.12 * (i % 5)); s.t = 0;
        if (!raf) raf = requestAnimationFrame(tick);
      }, 500 + i * 90));
    }
  }

  /* ---------- Catalogue des formations ---------- */
  const cat = document.querySelector("[data-catalogue]");
  if (cat) {
    const tabs = document.querySelector("[data-tabs]");
    tabs.innerHTML = `<button type="button" data-f="all" aria-pressed="true">Tous les pôles</button>` +
      D.poles.map(p => `<button type="button" data-f="${p.id}" aria-pressed="false">Pôle ${p.id} · ${p.court}</button>`).join("");

    const li = a => a.map(x => `<li>${x}</li>`).join("");
    cat.innerHTML = D.poles.map(p => {
      const fs = D.formations.filter(f => f.pole === p.id);
      return `<section class="pole-block" id="pole-${p.id}" data-pole="${p.id}">
        <div class="pole-block__head"><span class="register__no">${p.id}</span>
          <div><span class="sc muted">Pôle ${p.id} · ${fs.length} formations</span>
          <h2>${p.nom}</h2><p>${p.intro}</p></div></div>
        ${fs.map(f => `
        <details class="fiche" id="f-${f.code.replace(".", "-")}">
          <summary>
            <span class="fiche__code">${f.code}</span>
            <span><h3>${f.titre}</h3><span class="cit">« ${f.citation} »</span></span>
            <span class="fiche__dur sc"><b>${f.duree}</b> · ${f.heures}</span>
            <span class="fiche__plus" aria-hidden="true">+</span>
          </summary>
          <div class="fiche__body">
            <div class="fiche__meta">
              <div><h4>Public cible</h4><p>${f.public}</p></div>
              <div><h4>Finalité</h4><p>${f.finalite}</p></div>
            </div>
            <div class="fiche__seq"><h4>Contenu et séquences</h4><ol>${li(f.contenu)}</ol></div>
            <div class="fiche__side">
              <h4>Pédagogie</h4><ul>${li(f.pedagogie || D.pedagogieCommune)}</ul>
              <h4>Évaluation des acquis</h4><ul>${li(f.evaluation || D.evaluationCommune)}</ul>
            </div>
            ${f.note ? `<p class="fiche__note"><b>Point de vigilance.</b> ${f.note}</p>` : ""}
            <div class="fiche__cta"><a class="link" href="contact.html?formation=${encodeURIComponent(f.code)}">Demander cette formation <span>→</span></a></div>
          </div>
        </details>`).join("")}
      </section>`;
    }).join("");

    function filter(id) {
      tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === id));
      cat.querySelectorAll(".pole-block").forEach(s => (s.hidden = id !== "all" && s.dataset.pole !== id));
    }
    tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) filter(b.dataset.f); });
    const h = location.hash.match(/^#pole-(\d)/);
    if (h) { filter(h[1]); }
    const fh = location.hash.match(/^#f-/);
    if (fh) { const d = document.querySelector(location.hash); if (d) { d.open = true; d.scrollIntoView(); } }
  }

  /* ---------- Formulaire de contact ---------- */
  const form = document.querySelector("[data-contact]");
  if (form) {
    const sel = form.querySelector("[name=objet]");
    sel.innerHTML = `<option value="">Choisir…</option>
      <optgroup label="Conseil et accompagnement">
        <option>Audit / diagnostic</option><option>Accompagnement de transformation</option>
        <option>Conférence, masterclass ou atelier</option></optgroup>` +
      D.poles.map(p => `<optgroup label="Pôle ${p.id} — ${p.court}">` +
        D.formations.filter(f => f.pole === p.id).map(f => `<option value="${f.code}">${f.code} — ${f.titre}</option>`).join("") +
        `</optgroup>`).join("") + `<option>Autre demande</option>`;
    const q = new URLSearchParams(location.search).get("formation");
    if (q) sel.value = q;

    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(form);
      const corps = [
        `Nom : ${d.get("nom")}`, `Organisation : ${d.get("organisation")}`,
        `Téléphone : ${d.get("tel")}`, `Objet : ${sel.options[sel.selectedIndex].text}`, "", d.get("message")
      ].join("\n");
      const to = D.contact.email.includes("@") ? D.contact.email : "";
      location.href = `mailto:${to}?subject=${encodeURIComponent("Demande — " + sel.options[sel.selectedIndex].text)}&body=${encodeURIComponent(corps)}`;
    });
  }

  /* ---------- Mouvement ---------- */
  // Lancé après les scripts de page (les pôles de l'accueil sont injectés ensuite).
  const motion = document.documentElement.classList.contains("motion");
  function setupMotion() {
    // Grilles en cascade : chaque enfant reçoit son rang
    const grids = ".poles, .values, .formats, .score, .ledger, .register, .steps, .levels, .stats .wrap, .checks, .dash, .pole-block";
    document.querySelectorAll(grids).forEach(g => {
      if (g.closest(".stagger")) return;
      g.classList.remove("reveal");
      g.classList.add("stagger");
      [...g.children].forEach((c, i) => c.style.setProperty("--i", Math.min(i, 8)));
    });

    const watched = document.querySelectorAll(".reveal, .stagger, .eyebrow, .mvt__label, .split__media");
    const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
      if (e.target.matches(".stats .wrap")) countUp(e.target);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    watched.forEach(el => (io && motion ? io.observe(el) : el.classList.add("in")));
  }

  // Chiffres clés qui défilent jusqu'à leur valeur
  function countUp(box) {
    if (!motion) return;
    box.querySelectorAll("b").forEach((b, i) => {
      const node = [...b.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.textContent));
      if (!node) return;
      const to = parseInt(node.textContent, 10), t0 = performance.now() + i * 120, dur = 1400;
      const step = now => {
        const k = Math.min(1, Math.max(0, (now - t0) / dur));
        node.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      node.textContent = "0";
      requestAnimationFrame(step);
    });
  }

  // Barre de lecture, ombre de l'en-tête et léger parallaxe des photos de fond
  const mast = document.querySelector(".masthead");
  const bar = mast && mast.appendChild(Object.assign(document.createElement("span"), { className: "progress" }));
  const bgs = motion ? [...document.querySelectorAll(".page-head__bg, .cta__bg")] : [];
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    if (mast) mast.classList.toggle("is-scrolled", y > 8);
    if (bar) bar.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    bgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)); // -1 … 1
      img.style.setProperty("--py", (c * -40).toFixed(1) + "px");
    });
  }
  /* ---------- Valeurs au défilement (page Cabinet) ---------- */
  // Chaque valeur occupe un cinquième de la section épinglée ; sans animation, la liste reste affichée.
  const vSec = motion && document.querySelector("[data-valeurs]");
  let valeursScroll = () => {};
  if (vSec) {
    const items = [...vSec.querySelectorAll(".valeurs__list li")].map(li => [li.querySelector("h3").textContent, li.querySelector("p").textContent]);
    vSec.classList.add("is-live");
    vSec.querySelector(".valeurs__inner").insertAdjacentHTML("beforeend", `
      <div class="valeurs__word" aria-hidden="true"></div>
      <p class="valeurs__desc" aria-hidden="true"></p>
      <div class="valeurs__dots">${items.map(([t], i) => `<button type="button" data-i="${i}" aria-label="${t}">${t[0]}</button>`).join("")}</div>
      <div class="valeurs__track" aria-hidden="true"><i></i></div>`);
    const word = vSec.querySelector(".valeurs__word"), desc = vSec.querySelector(".valeurs__desc");
    const dots = [...vSec.querySelectorAll(".valeurs__dots button")], track = vSec.querySelector(".valeurs__track i");
    let cur = -1;
    const show = i => {
      if (i === cur) return;
      word.classList.toggle("back", i < cur);
      word.querySelectorAll(".w.out").forEach(o => o.remove()); // un seul mot sortant à la fois
      word.querySelectorAll(".w").forEach(o => { o.classList.add("out"); setTimeout(() => o.remove(), 300); });
      word.insertAdjacentHTML("beforeend", `<div class="w${cur < 0 ? "" : " in"}">${[...items[i][0]].map((c, k) => `<span style="--k:${k}">${c}</span>`).join("")}</div>`);
      desc.innerHTML = `<span>${items[i][1]}</span>`;
      dots.forEach((d, j) => d.setAttribute("aria-current", j === i));
      cur = i;
    };
    valeursScroll = () => {
      const r = vSec.getBoundingClientRect(), span = r.height - innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / span));
      show(Math.min(items.length - 1, Math.floor(p * items.length)));
      track.style.setProperty("--p", p.toFixed(3));
    };
    dots.forEach(d => d.addEventListener("click", () => {
      const span = vSec.offsetHeight - innerHeight;
      scrollTo({ top: vSec.getBoundingClientRect().top + scrollY + span * ((+d.dataset.i + .5) / items.length), behavior: "smooth" });
    }));
    show(0);
  }
  const setMast = () => mast && document.documentElement.style.setProperty("--mast-h", mast.offsetHeight + "px");
  setMast();

  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); valeursScroll(); }); } }, { passive: true });
  addEventListener("resize", () => { setMast(); onScroll(); valeursScroll(); });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { setupMotion(); onScroll(); });
  else { setupMotion(); onScroll(); }
})();
