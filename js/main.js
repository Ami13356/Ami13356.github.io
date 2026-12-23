/* =========================================================
   Portfolio Aminata CISSE — animations et petites fonctions
   ========================================================= */

/* ---- TES INFOS : remplace ces deux lignes, tout le site se met à jour ---- */
const CONFIG = {
  email: "ceaminata225@gmail.com",
  linkedin: "https://www.linkedin.com/in/aminata-cisse-a145a4352",
  roles: [
    "développeuse logicielle",
    "administratrice systèmes et réseaux",
    "passionnée de Linux et du cloud",
    "créatrice de Many Style"
  ]
};

document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- e-mail et LinkedIn ---- */
document.querySelectorAll(".js-mail").forEach(a => {
  if (CONFIG.email) a.href = "mailto:" + CONFIG.email;
  if (CONFIG.email && a.classList.contains("js-mail-text")) a.textContent = CONFIG.email;
});
document.querySelectorAll(".js-linkedin").forEach(a => {
  if (CONFIG.linkedin) a.href = CONFIG.linkedin;
  if (CONFIG.linkedin && a.classList.contains("js-linkedin-text")) a.textContent = "LinkedIn · Aminata CISSE";
});

/* ---- année du pied de page ---- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---- menu : ombre au défilement, barre de lecture, bouton retour en haut ---- */
const nav = document.getElementById("nav");
const bar = document.getElementById("progress-bar");
const toTop = document.getElementById("to-top");
function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 30);
  toTop.classList.toggle("show", y > 700);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

/* ---- menu téléphone ---- */
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!open));
  menu.classList.toggle("open", !open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", "false");
  menu.classList.remove("open");
}));

/* ---- lien du menu actif selon la section visible ---- */
const links = [...menu.querySelectorAll("a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => s && spy.observe(s));

/* ---- compteurs qui montent ---- */
function countUp(el) {
  const to = +el.dataset.to;
  if (reduceMotion) { el.textContent = to; return; }
  const start = performance.now(), dur = 1400;
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

/* ---- apparition des blocs au défilement ---- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add("in");
    el.querySelectorAll(".count").forEach(countUp);
    el.querySelectorAll(".og").forEach(o => o.classList.add("in"));
    io.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  // petit décalage entre les cartes d'une même grille
  const siblings = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains("reveal")) : [];
  const idx = siblings.indexOf(el);
  if (idx > 0) el.style.transitionDelay = Math.min(idx * 0.08, 0.4) + "s";
  io.observe(el);
});

/* ---- texte qui s'écrit tout seul ---- */
const typed = document.getElementById("typed");
if (typed && !reduceMotion) {
  let r = 0, i = CONFIG.roles[0].length, deleting = true;
  const tick = () => {
    const word = CONFIG.roles[r];
    if (deleting) {
      i--;
      if (i <= 0) { deleting = false; r = (r + 1) % CONFIG.roles.length; }
    } else {
      i++;
      if (i >= CONFIG.roles[r].length) { deleting = true; typed.textContent = CONFIG.roles[r]; return setTimeout(tick, 2200); }
    }
    typed.textContent = CONFIG.roles[r].slice(0, Math.max(i, 0));
    setTimeout(tick, deleting ? 35 : 70);
  };
  setTimeout(tick, 2600);
}

/* ---- léger effet de profondeur sur la photo (souris) ---- */
const zone = document.querySelector(".avatar");
if (zone && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    zone.style.transform = `translate(${x}px, ${y}px)`;
  });
}

/* ---- formulaire : ouvre la messagerie avec le message prêt ---- */
const form = document.getElementById("contact-form");
form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form);
  const note = document.getElementById("form-note");
  if (!CONFIG.email) {
    note.textContent = "Adresse e-mail à configurer dans js/main.js.";
    return;
  }
  const subject = d.get("objet") || "Contact depuis ton portfolio";
  const body = `${d.get("message")}\n\n${d.get("nom")} · ${d.get("email")}`;
  window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Merci ! Votre messagerie s'ouvre avec le message prêt à envoyer.";
  form.reset();
});
