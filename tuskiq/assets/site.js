// ============ TUSKIQ — Shared site behaviour ============

// ---- Form emails (Web3Forms, free: 250 messages / month) ----
// The access key comes from web3forms.com (sent to tuskiq@orejeen.com). It is safe to be public.
const WEB3FORMS_KEY = "61b85282-9317-49ca-8624-91ab731cd6d4";
function tuskiqSend(fields, subject) {
  if (location.protocol === "file:") return Promise.reject(new Error("local"));
  if (!/^[0-9a-f-]{36}$/i.test(WEB3FORMS_KEY)) return Promise.reject(new Error("no key"));
  const body = Object.assign({ access_key: WEB3FORMS_KEY, subject: subject, from_name: "Site TUSKIQ" }, fields);
  return fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  })
    .then((r) => r.json().catch(() => ({})).then((j) => { if (!r.ok || j.success === false) throw new Error(j.message || "HTTP " + r.status); return j; }));
}
function thanksUrl(fr, params) {
  const u = new URL(fr ? "merci.html" : "thank-you.html", location.href);
  Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
  return u.href;
}
document.addEventListener("DOMContentLoaded", () => {
  injectHeader();
  injectFooter();
  wireNav();
  wireReveal();
  wireFAQ();
  wireCounters();
});

// Page slug -> filename per language. Slug is the stable cross-language key
// stored on <body data-page="...">.
const PAGE_FILES = {
  fr: {
    home: "index.html", about: "a-propos.html", services: "services.html",
    industries: "secteurs.html", "why-us": "pourquoi-nous.html", team: "equipe.html",
    "case-studies": "realisations.html", testimonials: "temoignages.html",
    blog: "blog.html", faq: "faq.html", contact: "contact.html", diagnostic: "diagnostic.html",
  },
  en: {
    home: "index.html", about: "about.html", services: "services.html",
    industries: "industries.html", "why-us": "why-us.html", team: "team.html",
    "case-studies": "case-studies.html", testimonials: "testimonials.html",
    blog: "blog.html", faq: "faq.html", contact: "contact.html", diagnostic: "diagnostic.html",
  },
};

const I18N = {
  fr: {
    nav: [
      ["home", "Accueil"], ["about", "À propos"], ["services", "Services"],
      ["industries", "Secteurs"], ["case-studies", "Réalisations"],
      ["blog", "Blog"], ["contact", "Contact"],
    ],
    diagnostic: "Diagnostic gratuit",
    footerTagline:
      "Transformer les données en décisions intelligentes. Conseil en Business Intelligence, gestion des données, Cloud et formation professionnelle à Abidjan, Côte d'Ivoire.",
    footerNavTitle: "Navigation",
    footerResTitle: "Ressources",
    footerContactTitle: "Contact",
    footerNav: [["about", "À propos"], ["services", "Nos services"], ["industries", "Secteurs"], ["why-us", "Pourquoi nous choisir"], ["team", "Notre équipe"]],
    footerRes: [["case-studies", "Réalisations"], ["testimonials", "Témoignages"], ["blog", "Blog & Insights"], ["faq", "FAQ"], ["diagnostic", "Diagnostic gratuit"], ["contact", "Contact"]],
    address: "Abidjan, Côte d'Ivoire",
    hoursTitle: "Horaires",
    hours: [["Lundi – Vendredi", "8h00 – 17h30"], ["Samedi", "9h00 – 14h00"], ["Dimanche", "Fermé"]],
    rights: "Tous droits réservés.",
    madeIn: "Conçu à Abidjan",
  },
  en: {
    nav: [
      ["home", "Home"], ["about", "About"], ["services", "Services"],
      ["industries", "Industries"], ["case-studies", "Case Studies"],
      ["blog", "Blog"], ["contact", "Contact"],
    ],
    diagnostic: "Free Diagnostic",
    footerTagline:
      "Turning data into intelligent decisions. Business Intelligence, data management, Cloud and professional training consulting in Abidjan, Côte d'Ivoire.",
    footerNavTitle: "Navigation",
    footerResTitle: "Resources",
    footerContactTitle: "Contact",
    footerNav: [["about", "About"], ["services", "Our Services"], ["industries", "Industries"], ["why-us", "Why Choose Us"], ["team", "Our Team"]],
    footerRes: [["case-studies", "Case Studies"], ["testimonials", "Testimonials"], ["blog", "Blog & Insights"], ["faq", "FAQ"], ["diagnostic", "Free diagnostic"], ["contact", "Contact"]],
    address: "Abidjan, Côte d'Ivoire",
    hoursTitle: "Opening hours",
    hours: [["Monday – Friday", "8:00 – 17:30"], ["Saturday", "9:00 – 14:00"], ["Sunday", "Closed"]],
    rights: "All rights reserved.",
    madeIn: "Made in Abidjan",
  },
};

function getLang() {
  return document.body.getAttribute("data-lang") || "fr";
}
function getPageSlug() {
  return document.body.getAttribute("data-page") || "home";
}
function otherLang(lang) {
  return lang === "fr" ? "en" : "fr";
}
function urlFor(lang, slug) {
  return PAGE_FILES[lang][slug] || PAGE_FILES[lang].home;
}

function injectHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const lang = getLang();
  const slug = getPageSlug();
  const t = I18N[lang];
  const links = t.nav
    .map(([s, label]) => `<a href="${urlFor(lang, s)}" class="${s === slug ? "active" : ""}">${label}</a>`)
    .join("");
  const other = otherLang(lang);
  const switchHref = `../${other}/${urlFor(other, slug)}`;

  el.innerHTML = `
    <div class="wrap nav">
      <a href="${urlFor(lang, "home")}" class="logo"><span class="dot"></span>TUSKIQ</a>
      <nav class="nav-links" id="nav-links">
        ${links}
        <div class="lang-switch-mobile">
          <a href="${switchHref}" class="lang-pill">${lang === "fr" ? "EN" : "FR"}</a>
        </div>
      </nav>
      <div class="nav-cta">
        <a href="${switchHref}" class="lang-pill" title="${lang === "fr" ? "View in English" : "Voir en français"}">${lang === "fr" ? "EN" : "FR"}</a>
        <a href="${urlFor(lang, "diagnostic")}" class="btn btn-ghost btn-sm">${t.diagnostic}</a>
        <button class="nav-toggle" id="nav-toggle" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>`;
}

function wireNav() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

function injectFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const lang = getLang();
  const t = I18N[lang];
  const navLinks = t.footerNav.map(([s, label]) => `<a href="${urlFor(lang, s)}">${label}</a>`).join("");
  const resLinks = t.footerRes.map(([s, label]) => `<a href="${urlFor(lang, s)}">${label}</a>`).join("");

  el.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a href="${urlFor(lang, "home")}" class="logo"><span class="dot"></span>TUSKIQ</a>
          <p style="margin-top:14px;max-width:280px;color:rgba(255,255,255,0.6);font-size:14px;">
            ${t.footerTagline}
          </p>
          <div class="social-row" style="margin-top:18px;">
            <a href="#" aria-label="LinkedIn">${icon("linkedin")}</a>
            <a href="#" aria-label="Facebook">${icon("facebook")}</a>
            <a href="#" aria-label="Instagram">${icon("instagram")}</a>
            <a href="#" aria-label="X">${icon("x")}</a>
          </div>
        </div>
        <div>
          <h5>${t.footerNavTitle}</h5>
          ${navLinks}
        </div>
        <div>
          <h5>${t.footerResTitle}</h5>
          ${resLinks}
        </div>
        <div>
          <h5>${t.footerContactTitle}</h5>
          <a href="tel:+2250778720687">+225 07 78 72 06 87</a>
          <a href="mailto:tuskiq@orejeen.com">tuskiq@orejeen.com</a>
          <a href="#" style="pointer-events:none;">${t.address}</a>
          <h5 style="margin-top:22px;">${t.hoursTitle}</h5>
          <ul class="hours footer-hours">${t.hours.map(([d, h]) => `<li><span>${d}</span><b>${h}</b></li>`).join("")}</ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} TUSKIQ. ${t.rights}</span>
        <span>${t.madeIn} 🇨🇮</span>
      </div>
    </div>`;
}

function icon(name) {
  const icons = {
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.9.25-1.5 1.55-1.5H16.6V4.3C16.3 4.26 15.3 4.17 14.15 4.17c-2.4 0-4.05 1.47-4.05 4.15V10.5H7.6v3h2.5V21h3.4z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zm0 5.6a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4zM16.9 6.5a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0zM21 7.2c-.06-1.2-.33-2.27-1.2-3.14-.87-.87-1.94-1.14-3.14-1.2C15.4 2.8 8.6 2.8 7.34 2.86c-1.2.06-2.27.33-3.14 1.2C3.33 4.93 3.06 6 3 7.2 2.94 8.46 2.94 15.54 3 16.8c.06 1.2.33 2.27 1.2 3.14.87.87 1.94 1.14 3.14 1.2 1.26.06 8.06.06 9.32 0 1.2-.06 2.27-.33 3.14-1.2.87-.87 1.14-1.94 1.2-3.14.06-1.26.06-8.34 0-9.6zM19 17.2c-.13 1.34-.52 2.1-.9 2.5-.4.4-1.16.79-2.5.9-1.1.06-8 .06-9.1 0-1.34-.13-2.1-.52-2.5-.9-.4-.4-.79-1.16-.9-2.5-.06-1.1-.06-8 0-9.1.13-1.34.52-2.1.9-2.5.4-.4 1.16-.79 2.5-.9 1.1-.06 8-.06 9.1 0 1.34.13 2.1.52 2.5.9.4.4.79 1.16.9 2.5.06 1.1.06 8 0 9.1z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 3H21l-6.6 7.55L22 21h-6.1l-4.8-6.3L5.6 21H3.5l7.06-8.07L3 3h6.25l4.34 5.76L18.9 3zM17.8 19.1h1.15L8.28 4.83H7.04L17.8 19.1z"/></svg>',
  };
  return icons[name] || "";
}

function wireReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || items.length === 0) {
    items.forEach((i) => i.classList.add("in"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((i) => obs.observe(i));
}

function wireFAQ() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    if (!q) return;
    q.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      item
        .closest(".faq-list")
        ?.querySelectorAll(".faq-item")
        .forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}

function wireCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const decimals = el.getAttribute("data-decimals") ? parseInt(el.getAttribute("data-decimals")) : 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const dur = 1400;
      const t0 = performance.now();
      function frame(t) {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => e.isIntersecting && run());
      });
      obs.observe(el);
    } else {
      run();
    }
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const fr = getLang() === "fr";
  const btn = form.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  const val = (id) => { const el = form.querySelector("#" + id); return el ? el.value.trim() : ""; };
  const data = {
    [fr ? "Nom" : "Name"]: val("name"),
    [fr ? "Entreprise" : "Company"]: val("company"),
    [fr ? "Fonction" : "Job title"]: val("role"),
    [fr ? "Téléphone" : "Phone"]: val("phone"),
    email: val("email"),
    [fr ? "Secteur" : "Industry"]: val("sector"),
    [fr ? "Besoin principal" : "Main need"]: val("need"),
    Message: val("message"),
  };
  btn.innerHTML = fr ? "Envoi en cours…" : "Sending…";
  btn.disabled = true;
  tuskiqSend(data, (fr ? "Nouveau message TUSKIQ : " : "New TUSKIQ message: ") + val("company"))
    .then(() => { location.href = thanksUrl(fr, { t: "contact", c: val("company") }); })
    .catch(() => {
      btn.disabled = false;
      btn.innerHTML = original;
      const text = Object.entries(data).filter(([, v]) => v).map(([k, v]) => k + ": " + v).join("\n");
      alertBox(form, fr ? "L'envoi n'a pas fonctionné. Réessayez, ou envoyez votre message sur WhatsApp :" : "Sending didn't work. Try again, or send your message on WhatsApp:",
        "https://wa.me/2250778720687?text=" + encodeURIComponent(text), fr ? "Envoyer sur WhatsApp" : "Send on WhatsApp");
    });
  return false;
}
function alertBox(form, msg, link, linkText) {
  let p = form.querySelector(".form-error");
  if (!p) { p = document.createElement("p"); p.className = "form-error"; p.setAttribute("role", "alert"); p.style.cssText = "color:#C0392B;font-size:14px;margin:12px 0 0;"; form.appendChild(p); }
  p.textContent = msg;
  if (link) { const a = document.createElement("a"); a.href = link; a.target = "_blank"; a.rel = "noopener"; a.className = "btn btn-ghost btn-sm"; a.style.cssText = "margin-top:10px;display:inline-flex"; a.textContent = linkText; p.appendChild(document.createElement("br")); p.appendChild(a); }
}


// ===================== CLIENTS & PARTNERS =====================
// To add a client: put their logo in assets/clients/ and add one line below.
//   name  : company name (shown under the logo)
//   logo  : file name inside assets/clients/ (PNG or SVG, transparent background is best)
//   url   : their website (optional — leave "" for no link)
//   since : year you started working together (optional)
// Only list clients who have agreed to appear on your website.
const CLIENTS = [
  // { name: "Client name", logo: "client-logo.png", url: "https://client-website.com", since: "2026" },
];

function renderClients() {
  const box = document.getElementById("clients");
  if (!box || !CLIENTS.length) return;
  const fr = getLang() === "fr";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tiles = CLIENTS.map((c) => {
    const inner =
      (c.logo ? `<img src="../assets/clients/${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy">` : "") +
      `<span class="client-name">${esc(c.name)}</span>` +
      (c.since ? `<span class="client-since">${fr ? "Depuis" : "Since"} ${esc(c.since)}</span>` : "");
    return c.url
      ? `<a class="client" href="${esc(c.url)}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="client">${inner}</div>`;
  }).join("");
  const invite = `<a class="client client-invite" href="${urlFor(fr ? "fr" : "en", "diagnostic")}"><span class="plus" aria-hidden="true">+</span><span class="client-name">${fr ? "Votre entreprise ici ?" : "Your company here?"}</span><span class="client-since">${fr ? "Diagnostic gratuit" : "Free diagnostic"}</span></a>`;
  box.innerHTML = `<div class="wrap">
    <div class="clients-head">
      <div><div class="eyebrow">${fr ? "Ils nous font confiance" : "They trust us"}</div>
      <h2>${fr ? "Nos clients et partenaires" : "Our clients &amp; partners"}</h2></div>
      <p>${fr ? "Des organisations qui s'appuient sur TUSKIQ pour mieux exploiter leurs données." : "Organisations that rely on TUSKIQ to make better use of their data."}</p>
    </div>
    <div class="client-grid">${tiles}${invite}</div>
  </div>`;
  box.hidden = false;
}
document.addEventListener("DOMContentLoaded", renderClients);
