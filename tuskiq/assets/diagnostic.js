// ============ TUSKIQ — Diagnostic data gratuit / Free data diagnostic ============
// Answers are emailed to tuskiq@orejeen.com via tuskiqSend() in site.js (Web3Forms).
(function () {
  const WHATSAPP = "2250778720687";
  const box = document.getElementById("diag");
  if (!box) return;
  const lang = document.body.getAttribute("data-lang") === "en" ? "en" : "fr";

  const T = {
    fr: {
      s1: "Étape 1 · Vous et votre organisation",
      s2: "Étape 2 · Votre maturité data",
      s3: "Étape 3 · Votre environnement data",
      s3hint: "Plus vous en dites, plus notre analyse sera précise. Cochez tout ce qui s'applique.",
      s4: "Étape 4 · Votre projet data",
      name: "Nom et prénom", company: "Entreprise / Organisation", role: "Fonction",
      email: "Email", phone: "Téléphone / WhatsApp", city: "Ville",
      sector: "Secteur d'activité", size: "Nombre d'employés", choose: "Choisir…",
      sectors: ["Banque / Assurance / Microfinance", "Commerce / Distribution", "Hôtellerie / Restauration", "BTP / Immobilier", "Agriculture / Agro-industrie", "Industrie / Production", "Santé / Pharmacie", "Transport / Logistique", "Télécoms / Technologie", "Éducation / Formation", "ONG / Institution", "Administration publique", "Autre"],
      sizes: ["1 – 10", "11 – 50", "51 – 200", "201 – 500", "Plus de 500"],
      yes: "Oui", part: "En partie", no: "Non",
      count: (n, t) => `${n} / ${t} réponses`,
      wait: (n) => `Encore ${n} question${n > 1 ? "s" : ""} pour voir votre score.`,
      scoreTitle: "Votre maturité data",
      prioTitle: "Vos priorités data",
      allGood: "Excellente maturité : parlons analyse avancée et automatisation.",
      levels: [
        [30, "Débutant", "Vos données existent, mais elles ne vous aident pas encore à décider. Les premiers gains sont rapides."],
        [60, "En construction", "De bonnes bases, mais des données encore dispersées ou peu exploitées."],
        [85, "Avancé", "Vos données sont structurées : place à un vrai pilotage et à l'automatisation."],
        [100, "Expert", "Très bonne maturité. Allons plus loin avec l'analyse avancée et les prévisions."],
      ],
      sources: "Où se trouvent vos données ?",
      sourcesO: ["Fichiers Excel / CSV", "Google Sheets", "Base de données (SQL Server, MySQL, PostgreSQL…)", "ERP (Odoo, SAP, Sage…)", "CRM (Salesforce, HubSpot…)", "Logiciel métier", "Applications web / mobiles", "Formulaires de collecte (Kobo, ODK, Google Forms)", "API / sources externes", "Documents papier", "Je ne sais pas"],
      nbSources: "Combien de sources de données différentes utilisez-vous ?",
      nbSourcesO: ["1 – 2", "3 – 5", "6 – 10", "Plus de 10", "Je ne sais pas"],
      volume: "Volume de données",
      volumeO: ["Quelques fichiers", "Milliers à centaines de milliers de lignes", "Millions de lignes ou plus", "Je ne sais pas"],
      freq: "À quelle fréquence vos données sont-elles mises à jour ?",
      freqO: ["En temps réel", "Chaque jour", "Chaque semaine", "Chaque mois", "Irrégulièrement"],
      hosting: "Où sont hébergées vos données ?",
      hostingO: ["Sur les ordinateurs des équipes", "Serveur interne", "Cloud (Azure, AWS, Google…)", "Mixte", "Je ne sais pas"],
      tools: "Outils d'analyse et de reporting utilisés",
      toolsO: ["Aucun", "Excel", "Power BI", "Looker Studio", "Tableau / Qlik", "Python / R / SQL", "Autre"],
      team: "Qui s'occupe des données chez vous ?",
      teamO: ["Personne en particulier", "Une personne à temps partiel", "Un analyste ou responsable data", "Une équipe data / IT", "Un prestataire externe"],
      pains: "Vos principales difficultés avec les données",
      painsO: ["Données dispersées dans plusieurs outils", "Doublons, erreurs ou données manquantes", "Trop de temps à préparer les rapports", "Chiffres différents selon les services", "Pas de tableaux de bord", "Difficile d'accéder aux données", "Données peu sécurisées ou non sauvegardées", "Équipes peu formées", "On ne sait pas quoi faire de nos données"],
      goal: "Votre besoin principal",
      goalO: ["Tableaux de bord / Business Intelligence", "Centraliser les données (entrepôt de données)", "Nettoyer et fiabiliser les données", "Automatiser les rapports et flux de données", "Migration vers le Cloud (Azure)", "Gouvernance et sécurité des données", "Analyse avancée / prévisions", "Formation des équipes", "Je ne sais pas encore"],
      questions: "À quelles questions aimeriez-vous que vos données répondent ?",
      questionsPh: "Ex. : quels clients reviennent le plus, quelles agences performent, où perdons-nous du temps…",
      kpis: "Quels indicateurs (KPI) suivez-vous aujourd'hui, ou aimeriez-vous suivre ?",
      kpisPh: "Ex. : taux de satisfaction, délais de traitement, nombre de dossiers, chiffre d'affaires par agence…",
      users: "Combien de personnes utiliseraient les tableaux de bord ?",
      usersO: ["1 – 5", "6 – 20", "21 – 50", "Plus de 50"],
      when: "Quand souhaitez-vous démarrer ?",
      whenO: ["Le plus tôt possible", "Dans 1 à 3 mois", "Dans 3 à 6 mois", "Je me renseigne"],
      budget: "Budget envisagé (facultatif)",
      budgetO: ["Moins de 500 000 FCFA", "500 000 – 2 000 000 FCFA", "2 – 5 millions FCFA", "Plus de 5 millions FCFA", "À définir ensemble"],
      contactPref: "Comment préférez-vous être recontacté ?",
      contactPrefO: ["WhatsApp", "Appel", "Email"],
      source: "Comment nous avez-vous connus ?",
      sourceO: ["La boîte (QR code)", "Réseaux sociaux", "Bouche-à-oreille", "Google", "Événement / forum", "Autre"],
      notes: "Autre chose à nous dire ?",
      consent: "J'accepte que TUSKIQ utilise ces informations pour préparer mon diagnostic et me recontacter. Mes réponses restent confidentielles.",
      submit: "Recevoir mon diagnostic",
      sending: "Envoi en cours…",
      req: "Champ obligatoire",
      badEmail: "Email invalide",
      answerAll: "Merci de répondre aux questions de l'étape 2.",
      okTitle: "Merci, c'est bien reçu !",
      okText: (c) => `Nous analysons les réponses de ${c} et vous envoyons votre diagnostic data personnalisé sous 48 h ouvrées.`,
      okWa: "Nous écrire sur WhatsApp",
      waMsg: (c) => `Bonjour TUSKIQ, je viens d'envoyer mon diagnostic data pour ${c}.`,
      failTitle: "L'envoi n'a pas fonctionné",
      failText: "Vérifiez votre connexion et réessayez, ou envoyez-nous vos réponses sur WhatsApp en un clic.",
      failWa: "Envoyer sur WhatsApp",
      retry: "Réessayer",
      subject: (c, s) => `Nouveau diagnostic data TUSKIQ : ${c} (maturité ${s} %)`,
    },
    en: {
      s1: "Step 1 · You and your organisation",
      s2: "Step 2 · Your data maturity",
      s3: "Step 3 · Your data environment",
      s3hint: "The more you tell us, the more precise our analysis. Tick everything that applies.",
      s4: "Step 4 · Your data project",
      name: "Full name", company: "Company / Organisation", role: "Job title",
      email: "Email", phone: "Phone / WhatsApp", city: "City",
      sector: "Industry", size: "Number of employees", choose: "Choose…",
      sectors: ["Banking / Insurance / Microfinance", "Retail / Distribution", "Hotels / Restaurants", "Construction / Real estate", "Agriculture / Agribusiness", "Manufacturing", "Health / Pharmacy", "Transport / Logistics", "Telecoms / Technology", "Education / Training", "NGO / Institution", "Public sector", "Other"],
      sizes: ["1 – 10", "11 – 50", "51 – 200", "201 – 500", "More than 500"],
      yes: "Yes", part: "Partly", no: "No",
      count: (n, t) => `${n} / ${t} answered`,
      wait: (n) => `${n} more question${n > 1 ? "s" : ""} to see your score.`,
      scoreTitle: "Your data maturity",
      prioTitle: "Your data priorities",
      allGood: "Excellent maturity: let's talk advanced analytics and automation.",
      levels: [
        [30, "Beginner", "Your data exists, but it isn't helping you decide yet. The first gains come quickly."],
        [60, "Building", "Good foundations, but your data is still scattered or under-used."],
        [85, "Advanced", "Your data is structured: you're ready for real dashboards and automation."],
        [100, "Expert", "Very mature. Let's go further with advanced analytics and forecasting."],
      ],
      sources: "Where does your data live?",
      sourcesO: ["Excel / CSV files", "Google Sheets", "Database (SQL Server, MySQL, PostgreSQL…)", "ERP (Odoo, SAP, Sage…)", "CRM (Salesforce, HubSpot…)", "Industry-specific software", "Web / mobile apps", "Data collection forms (Kobo, ODK, Google Forms)", "APIs / external sources", "Paper documents", "I don't know"],
      nbSources: "How many different data sources do you use?",
      nbSourcesO: ["1 – 2", "3 – 5", "6 – 10", "More than 10", "I don't know"],
      volume: "Data volume",
      volumeO: ["A few files", "Thousands to hundreds of thousands of rows", "Millions of rows or more", "I don't know"],
      freq: "How often is your data updated?",
      freqO: ["Real time", "Daily", "Weekly", "Monthly", "Irregularly"],
      hosting: "Where is your data hosted?",
      hostingO: ["On staff computers", "In-house server", "Cloud (Azure, AWS, Google…)", "Mixed", "I don't know"],
      tools: "Analysis and reporting tools in use",
      toolsO: ["None", "Excel", "Power BI", "Looker Studio", "Tableau / Qlik", "Python / R / SQL", "Other"],
      team: "Who looks after data in your organisation?",
      teamO: ["No one in particular", "Someone part-time", "A data analyst or data lead", "A data / IT team", "An external provider"],
      pains: "Your main data challenges",
      painsO: ["Data scattered across several tools", "Duplicates, errors or missing data", "Reports take too long to prepare", "Figures differ between departments", "No dashboards", "Data is hard to access", "Data not secured or backed up", "Teams not trained", "We don't know what to do with our data"],
      goal: "Your main need",
      goalO: ["Dashboards / Business Intelligence", "Centralise data (data warehouse)", "Clean and improve data quality", "Automate reports and data flows", "Move to the Cloud (Azure)", "Data governance and security", "Advanced analytics / forecasting", "Team training", "Not sure yet"],
      questions: "Which questions would you like your data to answer?",
      questionsPh: "E.g. which customers come back most, which branches perform best, where we lose time…",
      kpis: "Which indicators (KPIs) do you track today, or want to track?",
      kpisPh: "E.g. satisfaction rate, processing times, number of cases, revenue per branch…",
      users: "How many people would use the dashboards?",
      usersO: ["1 – 5", "6 – 20", "21 – 50", "More than 50"],
      when: "When would you like to start?",
      whenO: ["As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "Just exploring"],
      budget: "Planned budget (optional)",
      budgetO: ["Under 500,000 FCFA", "500,000 – 2,000,000 FCFA", "2 – 5 million FCFA", "Over 5 million FCFA", "To be agreed together"],
      contactPref: "How would you like us to get back to you?",
      contactPrefO: ["WhatsApp", "Phone call", "Email"],
      source: "How did you hear about us?",
      sourceO: ["The box (QR code)", "Social media", "Word of mouth", "Google", "Event / forum", "Other"],
      notes: "Anything else we should know?",
      consent: "I agree that TUSKIQ may use this information to prepare my diagnostic and contact me. My answers stay confidential.",
      submit: "Get my diagnostic",
      sending: "Sending…",
      req: "Required",
      badEmail: "Invalid email",
      answerAll: "Please answer the step 2 questions.",
      okTitle: "Thank you, we've got it!",
      okText: (c) => `We're analysing the answers for ${c} and will send your personalised data diagnostic within 2 working days.`,
      okWa: "Message us on WhatsApp",
      waMsg: (c) => `Hello TUSKIQ, I've just sent my data diagnostic for ${c}.`,
      failTitle: "Sending didn't work",
      failText: "Check your connection and try again, or send us your answers on WhatsApp in one tap.",
      failWa: "Send on WhatsApp",
      retry: "Try again",
      subject: (c, s) => `New TUSKIQ data diagnostic: ${c} (maturity ${s}%)`,
    },
  }[lang];

  // Data-maturity questions (Yes = 1, Partly = 0.5, No = 0): [question, priority shown when not "Yes"]
  const Q = {
    fr: [
      ["Vos données sont-elles enregistrées dans des outils numériques (logiciels, bases de données, fichiers) plutôt que sur papier ?", "Numériser vos données pour pouvoir les exploiter."],
      ["Savez-vous précisément quelles données vous collectez et où elles sont stockées ?", "Cartographier vos données : quoi, où, qui."],
      ["Vos différentes sources de données (logiciels, fichiers, applications) sont-elles reliées entre elles ?", "Connecter vos sources de données entre elles."],
      ["Vos données sont-elles centralisées dans un même endroit (base ou entrepôt de données) ?", "Centraliser vos données dans une source unique."],
      ["Vos données sont-elles fiables : peu de doublons, d'erreurs ou de valeurs manquantes ?", "Nettoyer et fiabiliser vos données."],
      ["Avez-vous des indicateurs clés (KPI) définis et compris de la même façon par tous ?", "Définir des KPI clairs et partagés."],
      ["Disposez-vous de tableaux de bord qui se mettent à jour automatiquement ?", "Mettre en place des tableaux de bord automatiques (Power BI)."],
      ["Vos rapports sont-ils produits sans copier-coller ni ressaisie manuelle ?", "Automatiser vos rapports et vos flux de données."],
      ["Utilisez-vous vos données pour anticiper (tendances, prévisions), pas seulement pour constater ?", "Passer de l'analyse du passé à la prévision."],
      ["Existe-t-il des règles claires sur qui gère, modifie et consulte les données ?", "Mettre en place une gouvernance des données."],
      ["Vos données sont-elles sécurisées et sauvegardées automatiquement (Cloud ou serveur) ?", "Sécuriser et sauvegarder vos données (Cloud)."],
      ["Vos équipes savent-elles exploiter les données (Excel avancé, Power BI, SQL) ?", "Former vos équipes à l'exploitation des données."],
    ],
    en: [
      ["Is your data stored in digital tools (software, databases, files) rather than on paper?", "Digitise your data so it can be used."],
      ["Do you know exactly what data you collect and where it is stored?", "Map your data: what, where, who."],
      ["Are your data sources (software, files, apps) connected to each other?", "Connect your data sources."],
      ["Is your data centralised in one place (a database or data warehouse)?", "Centralise your data into a single source."],
      ["Is your data reliable: few duplicates, errors or missing values?", "Clean and improve your data quality."],
      ["Do you have key indicators (KPIs) defined and understood the same way by everyone?", "Define clear, shared KPIs."],
      ["Do you have dashboards that update automatically?", "Set up automatic dashboards (Power BI)."],
      ["Are your reports produced without copy-paste or manual re-entry?", "Automate your reports and data flows."],
      ["Do you use your data to anticipate (trends, forecasts), not just to look back?", "Move from looking back to forecasting."],
      ["Are there clear rules on who manages, changes and views data?", "Put data governance in place."],
      ["Is your data secured and backed up automatically (Cloud or server)?", "Secure and back up your data (Cloud)."],
      ["Can your teams work with data (advanced Excel, Power BI, SQL)?", "Train your teams to use data."],
    ],
  }[lang];

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const field = (id, label, type, req, ac) =>
    `<div class="field"><label for="d-${id}">${label}${req ? ' <span class="req">*</span>' : ""}</label><input id="d-${id}" name="${id}" type="${type}"${ac ? ` autocomplete="${ac}"` : ""}${req ? " required" : ""}><span class="err"></span></div>`;
  const select = (id, label, opts, req) =>
    `<div class="field"><label for="d-${id}">${label}${req ? ' <span class="req">*</span>' : ""}</label><select id="d-${id}" name="${id}"${req ? " required" : ""}><option value="">${T.choose}</option>${opts.map((o) => `<option>${esc(o)}</option>`).join("")}</select><span class="err"></span></div>`;
  const chips = (id, label, opts, multi) =>
    `<fieldset class="chips" data-id="${id}"><legend>${label}</legend><div>${opts
      .map((o) => `<label class="chip"><input type="${multi ? "checkbox" : "radio"}" name="${id}" value="${esc(o)}"><span>${esc(o)}</span></label>`)
      .join("")}</div></fieldset>`;
  const area = (id, label, ph) =>
    `<div class="field full"><label for="d-${id}">${label}</label><textarea id="d-${id}" name="${id}" rows="3"${ph ? ` placeholder="${esc(ph)}"` : ""}></textarea></div>`;

  box.innerHTML = `
  <form id="diag-form" novalidate>
    <p class="d-step">${T.s1}</p>
    <div class="d-grid">
      ${field("name", T.name, "text", true, "name")}
      ${field("company", T.company, "text", true, "organization")}
      ${field("email", T.email, "email", true, "email")}
      ${field("phone", T.phone, "tel", true, "tel")}
      ${select("sector", T.sector, T.sectors, true)}
      ${select("size", T.size, T.sizes, true)}
      ${field("role", T.role, "text", false, "organization-title")}
      ${field("city", T.city, "text", false, "address-level2")}
    </div>

    <p class="d-step">${T.s2}</p>
    <div class="d-prog"><span id="d-count"></span><div class="d-bar"><i id="d-bar"></i></div></div>
    <ol class="d-qs" id="d-qs">${Q.map(
      ([q], i) => `<li><span class="d-q">${esc(q)}</span><span class="d-yn" role="group" aria-label="${esc(q)}"><button type="button" data-i="${i}" data-v="1" aria-pressed="false">${T.yes}</button><button type="button" data-i="${i}" data-v="0.5" aria-pressed="false">${T.part}</button><button type="button" data-i="${i}" data-v="0" aria-pressed="false">${T.no}</button></span></li>`
    ).join("")}</ol>
    <div class="d-res" id="d-res" aria-live="polite"></div>

    <p class="d-step">${T.s3}</p>
    <p class="d-hint">${T.s3hint}</p>
    ${chips("sources", T.sources, T.sourcesO, true)}
    ${chips("nbSources", T.nbSources, T.nbSourcesO, false)}
    ${chips("volume", T.volume, T.volumeO, false)}
    ${chips("freq", T.freq, T.freqO, false)}
    ${chips("hosting", T.hosting, T.hostingO, false)}
    ${chips("tools", T.tools, T.toolsO, true)}
    ${chips("team", T.team, T.teamO, false)}
    ${chips("pains", T.pains, T.painsO, true)}

    <p class="d-step">${T.s4}</p>
    ${chips("goal", T.goal, T.goalO, false)}
    ${area("questions", T.questions, T.questionsPh)}
    ${area("kpis", T.kpis, T.kpisPh)}
    ${chips("users", T.users, T.usersO, false)}
    ${chips("when", T.when, T.whenO, false)}
    ${chips("budget", T.budget, T.budgetO, false)}
    ${chips("contactPref", T.contactPref, T.contactPrefO, false)}
    ${chips("source", T.source, T.sourceO, false)}
    ${area("notes", T.notes, "")}
    <input type="text" name="botcheck" class="d-hp" tabindex="-1" autocomplete="off" aria-hidden="true">

    <div class="checkbox-row d-consent"><input type="checkbox" id="d-consent" required><label for="d-consent">${T.consent}</label></div>
    <span class="err" id="d-consent-err"></span>
    <button type="submit" class="btn btn-primary d-submit">${T.submit}</button>
    <p class="d-formerr" id="d-formerr" role="alert"></p>
  </form>`;

  const form = document.getElementById("diag-form");
  const answers = new Array(Q.length).fill(null);

  function score() { return Math.round((answers.reduce((a, v) => a + (v || 0), 0) / Q.length) * 100); }
  function level(s) { return T.levels.find(([max]) => s <= max); }
  function priorities() { return Q.map((q, i) => [q[1], answers[i]]).filter(([, v]) => v !== null && v < 1).sort((a, b) => a[1] - b[1]).map(([p]) => p); }

  function renderScore() {
    const done = answers.filter((v) => v !== null).length;
    document.getElementById("d-count").textContent = T.count(done, Q.length);
    document.getElementById("d-bar").style.width = (done / Q.length) * 100 + "%";
    const res = document.getElementById("d-res");
    if (done === Q.length) document.getElementById("d-formerr").textContent = "";
    if (done < Q.length) { res.innerHTML = `<p class="d-wait">${T.wait(Q.length - done)}</p>`; res.classList.remove("on"); return; }
    const s = score(), [, name, text] = level(s), pr = priorities();
    res.classList.add("on");
    res.innerHTML = `
      <div class="d-score"><div class="d-ring" style="--p:${s}"><b>${s}</b><small>%</small></div>
      <div><p class="d-lvl">${T.scoreTitle} · <strong>${name}</strong></p><p>${text}</p></div></div>
      ${pr.length ? `<p class="d-prio-t">${T.prioTitle}</p><ul class="d-prio">${pr.slice(0, 3).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : `<p class="d-prio-t">${T.allGood}</p>`}`;
  }
  form.querySelectorAll(".d-yn button").forEach((b) =>
    b.addEventListener("click", () => {
      const i = +b.dataset.i;
      answers[i] = +b.dataset.v;
      b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      b.closest("li").classList.remove("missing");
      renderScore();
    })
  );
  renderScore();

  function setErr(input, msg) {
    const e = input.parentNode.querySelector(".err");
    if (e) e.textContent = msg || "";
    input.classList.toggle("bad", !!msg);
  }
  form.querySelectorAll("input[required],select[required]").forEach((el) =>
    el.addEventListener("input", () => setErr(el, ""))
  );
  document.getElementById("d-consent").addEventListener("change", (e) => { if (e.target.checked) document.getElementById("d-consent-err").textContent = ""; });

  function picked(id) {
    return [...form.querySelectorAll(`input[name="${id}"]:checked`)].map((x) => x.value).join(", ");
  }

  function collect() {
    const v = (id) => (form.querySelector(`[name="${id}"]`).value || "").trim();
    const s = score(), [, name] = level(s);
    const L = lang === "fr";
    const d = {};
    d[L ? "Nom" : "Name"] = v("name");
    d[L ? "Entreprise" : "Company"] = v("company");
    d[L ? "Fonction" : "Job title"] = v("role");
    d.email = v("email");
    d[L ? "Téléphone / WhatsApp" : "Phone / WhatsApp"] = v("phone");
    d[L ? "Ville" : "City"] = v("city");
    d[L ? "Secteur" : "Industry"] = v("sector");
    d[L ? "Employés" : "Employees"] = v("size");
    d[L ? "Maturité data" : "Data maturity"] = `${s} % (${name})`;
    Q.forEach(([q], i) => { d[`Q${i + 1}. ${q}`] = answers[i] === 1 ? T.yes : answers[i] === 0.5 ? T.part : T.no; });
    d[L ? "Priorités détectées" : "Priorities found"] = priorities().join(" | ") || "-";
    ["sources", "nbSources", "volume", "freq", "hosting", "tools", "team", "pains", "goal"].forEach((k) => { d[T[k]] = picked(k); });
    d[T.questions] = v("questions");
    d[T.kpis] = v("kpis");
    ["users", "when", "budget", "contactPref", "source"].forEach((k) => { d[T[k]] = picked(k); });
    d[T.notes] = v("notes");
    d[L ? "Langue" : "Language"] = L ? "Français" : "English";
    d.botcheck = v("botcheck");
    return d;
  }

  function waLink(text) { return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`; }

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    let first = null;
    form.querySelectorAll("input[required]:not([type=checkbox]),select[required]").forEach((el) => {
      let msg = "";
      if (!el.value.trim()) msg = T.req;
      else if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) msg = T.badEmail;
      setErr(el, msg);
      if (msg && !first) first = el;
    });
    const missing = answers.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
    form.querySelectorAll("#d-qs li").forEach((li, i) => li.classList.toggle("missing", missing.includes(i)));
    if (!first && missing.length) first = form.querySelectorAll("#d-qs li")[missing[0]];
    const consent = document.getElementById("d-consent");
    document.getElementById("d-consent-err").textContent = consent.checked ? "" : T.req;
    if (!first && !consent.checked) first = consent;
    document.getElementById("d-formerr").textContent = missing.length ? T.answerAll : "";
    if (first) { first.scrollIntoView({ behavior: "smooth", block: "center" }); if (first.focus) first.focus({ preventScroll: true }); return; }

    const data = collect();
    const company = form.querySelector('[name="company"]').value.trim();
    const btn = form.querySelector(".d-submit");
    btn.disabled = true; btn.textContent = T.sending;
    const subject = T.subject(company, score());
    tuskiqSend(data, subject)
      .then(() => { location.href = thanksUrl(lang === "fr", { c: company }); })
      .catch(() => {
        btn.disabled = false; btn.textContent = T.retry;
        const summary = Object.entries(data).filter(([k, v]) => k !== "botcheck" && v).map(([k, v]) => `${k}: ${v}`).join("\n");
        document.getElementById("d-formerr").innerHTML = `<strong>${T.failTitle}</strong><br>${T.failText}<br><a class="btn btn-ghost btn-sm" style="margin-top:10px" href="${waLink(subject + "\n\n" + summary)}" target="_blank" rel="noopener">${T.failWa}</a>`;
      });
  });
})();
