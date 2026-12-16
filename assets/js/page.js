/* =====================================================================
   Alessandro Chiri · comportamento della pagina (oltre al kit della taste-skill)
   Modulo ES: come gli script "defer" parte a pagina letta e prima dei moduli
   del kit che lo seguono nell'HTML, così i momenti animati leggono già la
   lingua giusta.
   - lingua IT/EN: l'italiano è nell'HTML, l'inglese qui sotto; il cambio di
     lingua ricarica la pagina con ?lang=
   - scrollspy: la voce del menu della sezione sullo schermo (aria-current)
   - tema chiaro/scuro: segue il sistema anche a pagina aperta
   - analytics GoatCounter (spento finché GC_CODE è "TUOCODICE")
   - contatore visite Abacus, mostrato oltre le 1000
   Senza JavaScript la pagina è completa, in italiano.
   ===================================================================== */

const GC_CODE = "TUOCODICE"; // <-- codice GoatCounter (vedi ISTRUZIONI-ANALYTICS.md)
const COUNTER = "https://abacus.jasoncameron.dev";
const COUNTER_KEY = "benz91x.github.io/visite";
const PREVIEW = /\/anteprima\//.test(location.pathname) || location.hostname.endsWith("netlify.app");

const root = document.documentElement;
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage off: the choice lives in the URL */ } },
};

/* ---------- Testi inglesi ---------- */
const EN = {
  "skip": "Skip to content",
  "nav.label": "Main",
  "nav.work": "Work",
  "nav.g1": "Consulting",
  "nav.g1a": "AI-assisted startup scouting",
  "nav.g1b": "Career",
  "nav.g1bs": "Deloitte, Micro Focus, Accenture",
  "nav.g1c": "Skills",
  "nav.g1cs": "Tools and certifications",
  "nav.g2": "Projects",
  "nav.g2a": "Apps for local residents",
  "nav.g2as": "Three free web apps",
  "nav.g2b": "Publications",
  "nav.g2bs": "Paper, book, talk",
  "nav.cardAlt": "The Farmacia di turno Mesagne app in dark mode, showing the pharmacy on duty right now",
  "nav.cardLine": "Live since 11 October 2026",
  "nav.app": "Apps",
  "nav.pub": "Publications",
  "nav.skills": "Skills",
  "nav.lang": "Italiano",
  "nav.langLabel": "Leggi la pagina in italiano",
  "nav.langCode": "it",
  "nav.langHref": "?lang=it",
  "cta": "Send me an email",

  "hero.kicker": "<span class=\"dot\" aria-hidden=\"true\"></span>Alessandro Chiri, open to new opportunities",
  "hero.h1": "Digital transformation consultant",
  "hero.lead": "I support companies and public bodies in innovation projects, from requirements to release. Since 2018 at Accenture, Micro Focus and now Deloitte NextHub.",
  "hero.cv": "Download my CV",
  "hero.alt": "Portrait of Alessandro Chiri",
  "hero.fRow": "Available",
  "hero.fWhere": "Bari or Milan",
  "hero.fTitle": "Senior Consultant or Manager roles",

  "pr.label": "Profile",
  "pr.text": "I get business and technology talking: I gather what decision-makers need, turn it into specifications for technical teams and follow every project through to the <strong>results</strong>.",

  "nh.h2": "Startup scouting on NextHub",
  "nh.s1t": "Gather client needs",
  "nh.s1": "Each need of a company or public body becomes an initiative, which the platform matches against its database of startups.",
  "nh.s1a": "Diagram of NextHub: data preparation, semantic matching and decision support",
  "nh.s2t": "Assess the proposed startups",
  "nh.s2": "The recommendation engine gives every startup an affinity score; I analyse and validate the most relevant solutions.",
  "nh.s2a": "NextHub matchmaking table with affinity score, explanation and feedback status",
  "nh.s3t": "Explain the choices to management",
  "nh.s3": "For every match the platform writes an explanation, which I turn into one-pagers and analyses for decision-makers.",
  "nh.s3a": "NextHub window explaining why a startup is relevant to an initiative",

  "xp.h2": "Career since 2018",
  "xp.lead": "Always between business and IT, from functional analysis to consulting.",
  "xp.1n": "Consultant, Deloitte NextHub",
  "xp.1": "Open innovation on xTech/NextHub: scouting, matchmaking and public funding.",
  "xp.1v": "2024 – now",
  "xp.2": "Through Experis Italia: ALM, UFT One and UFT Mobile, including at Enel.",
  "xp.3": "Requirements, processes and KPIs in Agile projects, in Rome.",
  "xp.4n": "BSc in Industrial Engineering",
  "xp.4": "University of Salento.",
  "xp.5n": "Technical diploma in industrial engineering",
  "xp.5": "I.T.I.S. “G. Giorgi”, mechanics.",

  "app.h2": "Three free apps for local residents",
  "app.lead": "I designed and built them in my spare time, using official data sources: no account needed, and they work offline.",
  "app.1": "What to put out tonight, in town or in the countryside, and more than 400 items to search. <a class=\"link\" href=\"https://benz91x.github.io/differenziata-san-vito-dei-normanni/\">Open the app</a>",
  "app.2": "Today’s, yesterday’s and tomorrow’s collection, with Thursday’s switch between glass and paper. <a class=\"link\" href=\"https://benz91x.github.io/differenziata-mesagne/\">Open the app</a>",
  "app.3": "Which of the eight pharmacies is on duty right now, one tap away from a call. <a class=\"link\" href=\"https://benz91x.github.io/farmacia-di-turno-mesagne/\">Open the app</a>",
  "app.open": "Open the app",
  "app.1v": "October 2026",
  "app.2v": "October 2026",
  "app.3v": "October 2026",
  "app.1a": "The Differenziata San Vito dei Normanni app: the choice between town and countryside and the waste to put out tonight",
  "app.2a": "The Differenziata Mesagne app: today’s, yesterday’s and tomorrow’s collection",
  "app.3a": "The Farmacia di turno Mesagne app: the pharmacy on duty now, with its address and a button to call it",
  "app.press": "In the press (in Italian)",
  "app.p1": "Qui Mesagne, article of 6 October 2026",
  "app.p2": "BrindisiReport, article of 7 October 2026",

  "pub.h2": "Publications and talks",
  "pub.lead": "A research paper on the platform I work on, a book written out of passion and a talk as a speaker.",
  "pub.1a": "Information, an MDPI journal",
  "pub.1t": "Paper on NextHub in Information",
  "pub.1": "MDPI, September 2026, open access. I ran the performance tests and the cross-language consistency tests.",
  "pub.1l": "Read the paper",
  "pub.2a": "Cover of the book Storia dei Videogiochi",
  "pub.2t": "Book: “Storia dei Videogiochi”",
  "pub.2": "Seventy years of video games, from the beginnings to today: my first book, a Kindle ebook in Italian.",
  "pub.2l": "See the book on Amazon",
  "pub.3t": "Talk at MicroCyber, Bari",
  "pub.3": "20 March 2026, for Deloitte: digital innovation and cybersecurity for SMEs, before business owners and experts.",
  "pub.3l": "Read the news (in Italian)",
  "pub.qd": "March 2026",

  "sk.h2": "Skills and certifications",
  "sk.lead": "The tools I use on projects, how I work and four Micro Focus certifications.",
  "sk.1n": "Software quality",
  "sk.1": "Certified on UFT One 15, LoadRunner 2020, ALM/Quality Center 15 and Mobile Center 2.",
  "sk.2n": "Analysis and processes",
  "sk.2": "Requirements, process modelling, Agile and Scrum.",
  "sk.3n": "Communication for management",
  "sk.3": "One-pagers, business cases and presentations.",
  "sk.4n": "Public funding",
  "sk.4": "Analysis of calls for funding and financing opportunities.",
  "sk.5n": "Languages",
  "sk.5": "Italian native, English B2 (EF SET).",
  "ab.label": "Quick actions",

  "close.h2": "Looking for a new consulting role",
  "close.line": "Senior Consultant, Manager or Senior Business Analyst, in Bari or Milan, hybrid or remote.",
  "f.work": "Work",
  "f.xp": "Career",
  "f.proj": "Projects",
  "f.app": "Apps for local residents",
  "f.pub": "Publications",
  "f.prof": "Profile",
  "f.skills": "Skills",
  "f.cv": "CV as PDF",
  "f.contact": "Contact",
  "f.note": "The apps are unofficial services: the municipalities and the Brindisi Order of Pharmacists are the official sources.",
  "f.credits": "NextHub figures from Fasciano et al., Information 2026 (CC BY 4.0). Names and logos are trademarks of their owners."
};

const DYN = { it: { visits: "Visite" }, en: { visits: "Visits" } };
const TITLE_EN = "Alessandro Chiri, digital transformation consultant";
const DESC_EN = "Consultant at Deloitte NextHub. Since 2018 on enterprise and innovation projects at Accenture, Micro Focus and Deloitte: career, projects, publications and CV.";

const lang = root.dataset.lang === "en" ? "en" : "it";

function applyEnglish() {
  for (const el of $$("[data-i18n]")) {
    const v = EN[el.dataset.i18n];
    if (v === undefined) continue;
    // plain text goes in as text; only the few entries with markup (all written here, none from outside) are parsed
    if (v.includes("<")) el.innerHTML = v; else el.textContent = v;
  }
  for (const el of $$("[data-i18n-attr]")) {
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":");
      if (EN[key] !== undefined) el.setAttribute(attr, EN[key]);
    }
  }
  /* the tools diagram reads its labels from its JSON when diagrams/mount.js runs, after this module */
  for (const s of $$('.dg[data-diagram] > script[type="application/json"]')) {
    s.textContent = s.textContent
      .replace("Gli strumenti che uso nei progetti: Jira, Confluence, Excel, SQL, Python e Apache JMeter", "The tools I use on projects: Jira, Confluence, Excel, SQL, Python and Apache JMeter")
      .replace('"Progetti"', '"Projects"').replace('"Excel e VBA"', '"Excel and VBA"');
  }
  document.title = TITLE_EN;
  document.querySelector('meta[name="description"]')?.setAttribute("content", DESC_EN);
}

/* il cambio di lingua ricarica la pagina: i momenti animati (parole divise
   in <span>, passi fissati allo scroll) ripartono con il testo giusto */
function toggleLang() {
  const next = lang === "it" ? "en" : "it";
  store.set("ac-lang", next);
  const u = new URL(location.href);
  u.searchParams.set("lang", next);
  location.replace(u.href);
}

/* ---------- Scrollspy: la voce del menu della sezione sullo schermo ----------
   Dove il browser conosce scroll-target-group, il CSS segna la voce con
   :target-current e qui si allinea solo aria-current a fine scroll; altrove
   un IntersectionObserver mette la classe .target-current (Modern Web Guidance). */
function initScrollspy() {
  const nav = document.querySelector(".nav__links");
  if (!nav) return;
  const links = $$('a[href^="#"]', nav).filter((a) => a.hash.length > 1);
  const mark = (current) => {
    for (const a of links) {
      if (a === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    }
  };
  if (CSS.supports("scroll-target-group: auto")) {
    // the bar's word first; a section only the dropdown names (Percorso) gets its menu item
    const sync = () => mark(nav.querySelector(".nav__link:target-current") ?? nav.querySelector("a:target-current"));
    // at scrollend the browser has not yet moved :target-current to the new section: read it two frames later
    const later = () => requestAnimationFrame(() => requestAnimationFrame(sync));
    later();
    addEventListener("scrollend", later);
    addEventListener("hashchange", later);
    return;
  }
  if (!("IntersectionObserver" in window)) return;
  const byId = new Map();
  for (const a of links) {
    const id = decodeURIComponent(a.hash.slice(1));
    if (!byId.has(id)) byId.set(id, []);
    byId.get(id).push(a);
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const active = byId.get(e.target.id) ?? [];
      for (const a of links) a.classList.toggle("target-current", active.includes(a));
      mark(active.find((a) => a.classList.contains("nav__link")) ?? active[0]);
    }
  }, { rootMargin: "-50% 0px -50% 0px" });
  for (const id of byId.keys()) {
    const section = document.getElementById(id);
    if (section) io.observe(section);
  }
}

/* ---------- Tema chiaro/scuro ----------
   system.js decide data-tone (che tiene scuro il footer su una pagina scura)
   una volta sola al caricamento; se il sistema cambia tema a pagina aperta lo
   si ricalcola qui, con la stessa soglia del kit. */
function initSchemeWatch() {
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const tone = () => {
    const hex = getComputedStyle(root).getPropertyValue("--p-bg").trim();
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const n = parseInt(m[1], 16);
    const L = 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
    root.dataset.tone = L < 0.18 ? "dark" : "light";
  };
  mq.addEventListener("change", tone);
}

/* ---------- Analytics (GoatCounter, opzionale) ---------- */
function initAnalytics() {
  if (PREVIEW || GC_CODE === "TUOCODICE") return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${GC_CODE}.goatcounter.com/count`;
  document.head.append(s);

  const queue = [];
  let ready = false;
  const flush = () => {
    if (!window.goatcounter?.count) return;
    ready = true;
    while (queue.length) window.goatcounter.count(queue.shift());
  };
  const poll = setInterval(() => { flush(); if (ready) clearInterval(poll); }, 400);
  setTimeout(() => clearInterval(poll), 15000);
  const ev = (path, title = path) => {
    const o = { path, title, event: true };
    if (ready) window.goatcounter.count(o); else queue.push(o);
  };

  const hit = new Set();
  addEventListener("scroll", () => {
    const max = root.scrollHeight - innerHeight;
    if (max <= 0) return;
    const pct = scrollY / max * 100;
    for (const m of [25, 50, 75, 100]) {
      if (!hit.has(m) && pct >= m - 0.5) { hit.add(m); ev(`scroll-${m}`, `Scroll ${m}%`); }
    }
  }, { passive: true });
  for (const [sec, label] of [[15, "15s"], [30, "30s"], [60, "1min"], [180, "3min"]]) {
    setTimeout(() => ev(`tempo-${label}`, `Permanenza ${label}`), sec * 1000);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a");
    if (!a) return;
    const h = (a.getAttribute("href") || "").toLowerCase();
    if (h.includes(".pdf")) ev("download-cv", "Download CV PDF");
    else if (h.startsWith("mailto:")) ev("click-email", "Click Email");
    else if (h.includes("linkedin.")) ev("click-linkedin", "Click LinkedIn");
    /* prima di "github.": le app stanno su benz91x.github.io */
    else if (h.includes("github.io/differenziata-")) ev(`click-app-${h.includes("mesagne") ? "mesagne" : "sanvito"}`, "Click app Differenziata");
    else if (h.includes("github.io/farmacia-di-turno-")) ev("click-app-farmacia", "Click app Farmacia di turno");
    else if (h.includes("github.")) ev("click-github", "Click GitHub");
    else if (h.includes("amazon.")) ev("click-libro", "Click libro su Amazon");
    else if (h.includes("mdpi.com") || h.includes("doi.org")) ev("click-articolo", "Click articolo MDPI");
    else if (h.includes("quimesagne.it")) ev("click-stampa", "Click articolo Qui Mesagne");
    else if (h.includes("brindisireport.it")) ev("click-stampa-brindisireport", "Click articolo BrindisiReport");
    else if (h.includes("confapi")) ev("click-confapi", "Click intervento Confapi");
  }, true);
  const params = new URLSearchParams(location.search);
  const src = (params.get("ref") || params.get("utm_source") || "").toLowerCase().replace(/[^a-z0-9-_]/g, "").slice(0, 40);
  if (src) ev(`fonte-${src}`, `Candidatura: ${src}`);
}

/* ---------- Contatore visite (compare oltre le 1000) ----------
   timeout dichiarativo (AbortSignal.timeout), nessun referrer e nessun cookie
   verso il servizio esterno (Modern Web Guidance: privacy) */
async function initVisits() {
  const el = document.querySelector(".visits");
  if (!el) return;
  try {
    const r = await fetch(`${COUNTER}${PREVIEW ? "/get/" : "/hit/"}${COUNTER_KEY}`, {
      signal: AbortSignal.timeout(5000), referrerPolicy: "no-referrer", credentials: "omit",
    });
    if (!r.ok) return;
    const { value } = await r.json();
    if (typeof value !== "number" || value < 1000) return;
    el.textContent = `${DYN[lang].visits}: ${value.toLocaleString(lang === "en" ? "en-US" : "it-IT")}`;
    el.hidden = false;
  } catch { /* offline, blocked or slow: the count simply stays hidden */ }
}

/* le schermate delle app nascoste (peek-list) partono lazy e a bassa priorità;
   a pagina caricata si scaricano, così il cambio di immagine sulla riga è immediato */
addEventListener("load", () => {
  setTimeout(() => {
    for (const im of $$('img[data-peek-for][loading="lazy"]')) im.loading = "eager";
  }, 1500);
});

if (lang === "en") applyEnglish();
for (const b of $$('[data-action="lang"]')) {
  b.addEventListener("click", (e) => { e.preventDefault(); toggleLang(); });
}
initScrollspy();
initSchemeWatch();
initAnalytics();
initVisits();
