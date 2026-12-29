// Site de NOE (application éditée par GBH) — noelang.app.
//   node build.mjs   → index.html (anglais, marché américain), fr/, es/, learn-*/, aide.html, confidentialite.html, mentions-legales.html, 404.html, robots.txt, sitemap.xml, CNAME
// Accueil : une adresse par langue (/, /fr/, /es/), reliées par hreflang. Pages /learn-*/ : en anglais, d'après courses-en.json (scripts/sync-courses.mjs).
// Aide, confidentialité, mentions légales : trois langues à la même adresse (l'App Store y pointe), le script masque les autres.
// Pas de formule gratuite (réglage FREE_PLAN de l'app coupé) : 7 jours d'essai, puis abonnement. Ne pas réécrire « gratuit chaque jour » sans vérifier.
// Exigence d'Apple : le nom complet de la société éditrice (GBH) est visible sur chaque page (pied de page), aide et contact publics.
// L'aide et la confidentialité viennent de l'app (app-legal.json, mis à jour par scripts/sync-app.mjs).
import { readFileSync, writeFileSync, existsSync, rmSync, mkdirSync } from "node:fs";

const cfg = JSON.parse(readFileSync(new URL("./site.json", import.meta.url), "utf8"));
const LEGAL = JSON.parse(readFileSync(new URL("./app-legal.json", import.meta.url), "utf8"));
// Corrections de l'allemand repris de l'app (relecture du 29/12/2026), réappliquées après chaque synchronisation.
for (const [a, b] of JSON.parse(readFileSync(new URL("./legal-de-fixes.json", import.meta.url), "utf8"))) {
  const src = JSON.stringify([LEGAL.HELP.de, LEGAL.PRIVACY.de]), q = (x) => JSON.stringify(x).slice(1, -1);
  if (!src.includes(q(a))) { console.warn("Correction allemande sans effet (texte changé dans l'app ?) :", a); continue; }
  [LEGAL.HELP.de, LEGAL.PRIVACY.de] = JSON.parse(src.replaceAll(q(a), q(b)));
}
for (const x of LEGAL.PRIVACY.de.sections) x[0] = { "Wozu": "Wozu wir die Daten verwenden", "Mit wem": "An wen wir Daten weitergeben", "Wie lange": "Wie lange wir die Daten speichern" }[x[0]] ?? x[0];
const DOMAIN = (cfg.domain || "").trim();
const EMAIL = DOMAIN ? `contact@${DOMAIN}` : cfg.fallbackEmail;
const BASE = DOMAIN ? `https://${DOMAIN}/` : cfg.fallbackBase;
const APPLE_ID = "6837946015";
const STORE = `https://apps.apple.com/app/id${APPLE_ID}`; // sans pays : Apple ouvre la boutique du visiteur
const COURSES = JSON.parse(readFileSync(new URL("./courses-en.json", import.meta.url), "utf8"));
const HOMES = { en: "/", fr: "/fr/", es: "/es/", de: "/de/" };
const PLANE = readFileSync(new URL("./assets/plane.svg", import.meta.url), "utf8").trim();
const YEAR = new Date().getFullYear();
import { GUIDES } from "./guides.mjs";
const GL = JSON.parse(readFileSync(new URL("./guides-lessons.json", import.meta.url), "utf8"));
const L3 = ["fr", "en", "es", "de"]; // langues du site
const DE = JSON.parse(readFileSync(new URL("./de.json", import.meta.url), "utf8")); // allemand, rangé par texte anglais
const MISSING = new Set();
const de = (en) => { if (!(en in DE)) MISSING.add(en); return DE[en] ?? en; };

const CO = {
  name: "GBH", street: "23 rue d'Anjou", city: "75008 Paris", siren: "934 041 229", siret: "934 041 229 00014",
  rcs: "934 041 229 R.C.S. Paris", vat: "FR18934041229", president: "Gabriel Brami",
  form: { fr: "Société par actions simplifiée (SAS)", en: "French simplified joint-stock company (SAS)", es: "Sociedad por acciones simplificada (SAS) francesa", de: "Vereinfachte Aktiengesellschaft französischen Rechts (SAS)" },
  capital: { fr: "1 000 €", en: "€1,000", es: "1.000 €", de: "1.000 €" },
};

// Texte dans les trois langues (l'espagnol reprend l'anglais s'il manque).
let ONE = null; // langue unique de la page en cours ; null = les trois dans la page
const T = (fr, en, es = en, tag = "span") => ONE ? { fr, en, es, get de() { return de(en); } }[ONE] : `<${tag} data-l="de">${de(en)}</${tag}><${tag} data-l="fr">${fr}</${tag}><${tag} data-l="en">${en}</${tag}><${tag} data-l="es">${es}</${tag}>`;
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const fixApp = (h) => h.replaceAll(LEGAL.CONTACT, EMAIL).replace(/confidentialite\.html#(en|es|de)/g, "confidentialite.html");
const editor = {
  fr: `NOE est une application éditée par <b>GBH</b>, société par actions simplifiée au capital de 1 000 €, ${CO.street}, ${CO.city}, France — RCS Paris ${CO.siren}.`,
  en: `NOE is an app published by <b>GBH</b>, a French simplified joint-stock company (SAS) with a share capital of €1,000, ${CO.street}, ${CO.city}, France — Paris trade register ${CO.siren}.`,
  es: `NOE es una aplicación editada por <b>GBH</b>, sociedad por acciones simplificada francesa con un capital de 1.000 €, ${CO.street}, ${CO.city}, Francia — Registro Mercantil de París ${CO.siren}.`,
  de: `NOE ist eine App von <b>GBH</b>, einer vereinfachten Aktiengesellschaft französischen Rechts (SAS) mit einem Gesellschaftskapital von 1.000 €, ${CO.street}, ${CO.city}, Frankreich – Handelsregister Paris, Nr. ${CO.siren}.`,
};

function page({ file, title, desc, body, lang = null, alts = null, ld = null, noindex = false }) {
  const url = BASE + file.replace(/index\.html$/, "");
  const sw = lang ? Object.keys(HOMES).map((l) => `<a href="${HOMES[l]}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")
    : L3.map((l) => `<button type="button" data-set="${l}" lang="${l}">${l.toUpperCase()}</button>`).join("");
  const h = lang ? HOMES[lang] : "/", hash = lang ? `#${lang}` : "";
  return `<!doctype html>
<html lang="${lang || "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${alts ? Object.entries(alts).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${BASE}${p.slice(1)}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${BASE}">` : ""}
<meta name="apple-itunes-app" content="app-id=${APPLE_ID}">
<meta property="og:type" content="${ld && JSON.stringify(ld).includes('"Article"') ? "article" : "website"}">
<meta property="og:site_name" content="NOE">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}assets/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#EAF3FF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1016" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/assets/noe-64.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/noe-180.png">
<link rel="preload" href="/fonts/nunito-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}
<script>
${lang ? `document.documentElement.className = "js";${file === "index.html" ? ' (function () { var h = { "#fr": "/fr/", "#es": "/es/", "#de": "/de/" }[location.hash]; if (h) location.replace(h); })();' : ""}` : `/* Langue : #fr, #en ou #es dans l'adresse, sinon le dernier choix, sinon celle du navigateur (anglais par défaut). */
(function () { var d = document.documentElement, h = (location.hash.match(/^#(fr|en|es|de)$/) || [])[1], l = h || ""; try { l = l || localStorage.getItem("noe-lang") || ""; } catch (e) {}
  if (!l) { var n = (navigator.language || "en").slice(0, 2).toLowerCase(); l = n === "fr" || n === "es" || n === "de" ? n : "en"; } d.lang = l; d.className = "js"; })();`}
</script>
</head>
<body>
<a class="skip" href="#main">${T("Aller au contenu", "Skip to content", "Ir al contenido")}</a>
<header class="top" id="top">
  <div class="wrap">
    <a class="logo" href="${h}" aria-label="NOE"><img src="/assets/noe-64.png" width="34" height="34" alt="">NOE</a>
    <nav class="nav" aria-label="Navigation">
      <a class="opt" href="${h}#how">${T("Comment ça marche", "How it works", "Cómo funciona")}</a>
      <a class="opt" href="${h}#plans">${T("Formules", "Pricing", "Precios")}</a>
      ${lang === "en" ? '<a class="opt" href="/guides/">Guides</a>' : ""}
      <a class="opt" href="/aide.html${hash}">${T("Aide", "Help", "Ayuda")}</a>
    </nav>
    <div class="langs-switch" role="group" aria-label="${{ fr: "Langue du site", en: "Site language", es: "Idioma del sitio", de: "Sprache der Website" }[lang] || "Language"}">
      ${sw}
    </div>
    <a class="btn primary sm try" href="${STORE}">${T("Télécharger", "Get the app", "Descargar")}</a>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="foot-brand"><img src="/assets/noe-64.png" width="40" height="40" alt=""><div><b>NOE</b><br>${T("Apprends une langue en parlant.", "Learn a language by speaking.", "Aprende un idioma hablando.")}</div></div>
    <p class="editor">${ONE ? editor[ONE] : L3.map((l) => `<span data-l="${l}">${editor[l]}</span>`).join("")}</p>
    <div class="foot-row">
      <div>© ${YEAR} GBH · ${mail}</div>
      <nav aria-label="${{ fr: "Liens", es: "Enlaces" }[lang] || "Links"}">
        ${lang === "en" ? LEARN.map((c) => `<a href="/${c.slug}/">Learn ${c.name}</a>`).join("\n        ") : ""}
        ${lang === "en" ? '<a href="/guides/">Free guides</a>\n        <a href="/about/">About NOE</a>' : ""}
        <a href="${STORE}">App Store</a>
        <a href="/aide.html${hash}">${T("Aide et assistance", "Help and support", "Ayuda y soporte")}</a>
        <a href="/confidentialite.html${hash}">${T("Confidentialité", "Privacy", "Privacidad")}</a>
        <a href="/mentions-legales.html${hash}">${T("Mentions légales", "Legal notice", "Aviso legal")}</a>
      </nav>
    </div>
  </div>
</footer>
<script>
(function () {
  var d = document.documentElement, bs = document.querySelectorAll("[data-set]");
  function mark() { for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-set") === d.lang ? "true" : "false"); }
  for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { d.lang = this.getAttribute("data-set"); try { localStorage.setItem("noe-lang", d.lang); } catch (e) {} mark(); };
  mark();
  /* Accueil anglais : propose la version dans la langue du navigateur, sans rediriger. */
  var sg = document.querySelector("[data-suggest='" + (navigator.language || "").slice(0, 2).toLowerCase() + "']"); if (sg) sg.hidden = false;
  var top = document.getElementById("top"), on = function () { top.classList.toggle("scrolled", window.scrollY > 4); };
  window.addEventListener("scroll", on, { passive: true }); on();
  /* Apparition au défilement (le contenu reste visible sans JavaScript ou si l'observateur manque). */
  var els = document.querySelectorAll("[data-r]");
  if (!("IntersectionObserver" in window)) { for (var j = 0; j < els.length; j++) els[j].classList.add("in"); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  for (var k = 0; k < els.length; k++) io.observe(els[k]);
})();
</script>
</body>
</html>
`.replace(/(\d) €/g, "$1\u00a0€");
}

const shot = (i, alt, extra = "") => `<picture><source srcset="/assets/noe-${ONE}-${i}.webp" type="image/webp"><img src="/assets/noe-${ONE}-${i}.jpg" width="520" height="1130" decoding="async" alt="${alt}"${extra}></picture>`;
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  globe: icon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>'),
  book: icon('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'),
  mic: icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  car: icon('<path d="M5 16l1.5-5.5A2 2 0 0 1 8.4 9h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="18" r=".6"/><circle cx="16.5" cy="18" r=".6"/>'),
  note: icon('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
  news: icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h6M7 13h10M7 16h8"/>'),
  bell: icon('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
  wifi: icon('<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/>'),
  spark: icon('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>'),
};

// Langues proposées selon la langue du visiteur ; code → [drapeau, fr, en, es]
const LANGS = { it: ["🇮🇹", "Italien", "Italian", "Italiano"], es: ["🇪🇸", "Espagnol", "Spanish", "Español"], en: ["🇬🇧", "Anglais", "English", "Inglés"], fr: ["🇫🇷", "Français", "French", "Francés"], de: ["🇩🇪", "Allemand", "German", "Alemán"], he: ["🇮🇱", "Hébreu", "Hebrew", "Hebreo"] };
const ORDER = { en: ["es", "fr", "it", "de", "he"], fr: ["it", "en", "es", "de", "he"], es: ["en", "it", "fr", "de", "he"], de: ["en", "es", "it", "fr", "he"] };
const hellos = [["Ciao!", "it"], ["¡Hola!", "es"], ["Hello!", "en"], ["Bonjour !", "fr"], ["שָׁלוֹם", "he"]];

const steps = [
  [I.globe, "Choisis ta langue", "Pick your language", "Elige tu idioma",
    "Italien, anglais, espagnol, allemand ou hébreu, en partant de zéro.", "Spanish, French, Italian, German or Hebrew, starting from zero.", "Inglés, italiano, francés, alemán o hebreo, empezando desde cero."],
  [I.book, "Une leçon courte par jour", "One short lesson a day", "Una lección corta al día",
    "Quelques minutes : les mots dits par Lino, une explication claire, des exercices corrigés tout de suite.", "A few minutes: words spoken by Lino, a clear explanation, exercises corrected instantly.", "Unos minutos: palabras dichas por Lino, una explicación clara, ejercicios corregidos al instante."],
  [I.mic, "Parle à voix haute", "Speak out loud", "Habla en voz alta",
    "Discute avec des personnages comme dans la vraie vie. Ils te répondent et te corrigent avec bienveillance.", "Chat with characters like in real life. They answer and kindly correct you.", "Conversa con personajes como en la vida real. Te responden y te corrigen con amabilidad."],
];

const features = [
  [2, "Des leçons courtes, corrigées tout de suite", "Short lessons, corrected instantly", "Lecciones cortas, corregidas al instante",
    "Vocabulaire dit par Lino, phrases à trous, traductions : chaque réponse est corrigée à la seconde, avec un indice si tu bloques.",
    "Vocabulary spoken by Lino, fill-in-the-blanks, translations: every answer is corrected in a second, with a hint if you get stuck.",
    "Vocabulario dicho por Lino, frases para completar, traducciones: cada respuesta se corrige al momento, con una pista si te atascas."],
  [1, "Des conversations à voix haute", "Speak out loud from day one", "Conversaciones en voz alta",
    "Commander un café à Rome, réserver une chambre à Madrid, parler de ta journée : tu parles, un personnage animé par l'IA te répond à voix haute et te corrige en douceur.",
    "Order a coffee in Rome, book a room in Madrid, talk about your day: you speak, and an AI character answers out loud and gently corrects you.",
    "Pedir un café en Roma, reservar una habitación en Madrid, hablar de tu día: tú hablas y un personaje con IA te responde en voz alta y te corrige con suavidad."],
  [3, "Un parcours qui avance avec toi", "A path that moves with you", "Un recorrido que avanza contigo",
    "Chaque jour, ton billet pour la leçon suivante. Le parcours va des bases au niveau C1 (B1 pour l'hébreu) et revient sur les mots que tu oublies.",
    "Every day, your ticket to the next lesson. The course runs from the basics to C1, an advanced level (B1 for Hebrew), and brings back the words you forget.",
    "Cada día, tu billete para la siguiente lección. El recorrido va desde lo básico hasta el C1 (B1 en hebreo) y repasa las palabras que olvidas."],
  [4, "Des situations de la vraie vie", "Real-life situations", "Situaciones de la vida real",
    "Prends un café avec Marco à Rome, apprends une recette avec Nonna Rosa : chaque personnage a son caractère et une mission pour toi.",
    "Get a coffee from Marco in Rome or learn a recipe with Nonna Rosa: every character has a personality and a mission for you.",
    "Tómate un café con Marco en Roma o aprende una receta con la nonna Rosa: cada personaje tiene su carácter y una misión para ti."],
];

const extras = [
  [I.car, "Mode voiture", "Car mode", "Modo coche", "Révise à voix haute pendant tes trajets, sans toucher l'écran.", "Practice out loud on the road, without touching the screen.", "Repasa en voz alta durante tus trayectos, sin tocar la pantalla."],
  [I.globe, "Toutes les langues incluses", "Every language included", "Todos los idiomas incluidos", "Un seul abonnement pour toutes les langues : passe de l'une à l'autre quand tu veux.", "One subscription covers every language, so you can switch whenever you like.", "Una sola suscripción para todos los idiomas: cambia cuando quieras."],
  [I.note, "Carnet de mots", "Word notebook", "Cuaderno de palabras", "Les mots que tu ne connais pas sont gardés, toujours sous la main.", "Words you don't know are saved, always at hand.", "Las palabras que no conoces se guardan, siempre a mano."],
  [I.spark, "Révisions sur mesure", "Tailored reviews", "Repasos a medida", "Des exercices faits pour toi, sur tes erreurs, et tes traductions corrigées.", "Exercises made for you, on your mistakes, and your translations corrected.", "Ejercicios hechos para ti, sobre tus errores, y tus traducciones corregidas."],
  [I.bell, "Rappels sympas", "Friendly reminders", "Recordatorios simpáticos", "Un petit mot à l'heure que tu choisis, et rien dès que tu t'es entraîné.", "A short nudge at the time you choose, and nothing once you've practiced.", "Un mensajito a la hora que elijas, y nada si ya has practicado."],
  [I.wifi, "Partout, même hors ligne", "Everywhere, even offline", "En todas partes, incluso sin conexión", "Ta progression suit ton compte sur tous tes appareils et se synchronise au retour du réseau.", "Your progress follows your account on every device and syncs when you're back online.", "Tu progreso te sigue en todos tus dispositivos y se sincroniza al volver la conexión."],
];

// Prix : ceux de l'App Store (États-Unis pour l'anglais, zone euro pour le français et l'espagnol).
const PRICE = { en: { p: ["$8.99", "$79.99"], e: ["$17.99", "$129.99"] }, fr: { p: ["9,99 €", "89,99 €"], e: ["19,99 €", "149,99 €"] }, es: { p: ["9,99 €", "89,99 €"], e: ["19,99 €", "149,99 €"] }, de: { p: ["9,99 €", "89,99 €"], e: ["19,99 €", "149,99 €"] } };
const plans = [
  ["Premium", "p", "Pour progresser tous les jours", "To improve every day", "Para progresar cada día",
    [["Toutes les leçons, sans limite", "All lessons, unlimited", "Todas las lecciones, sin límite"], ["Jusqu'à 20 minutes de conversation par jour", "Up to 20 minutes of conversation a day", "Hasta 20 minutos de conversación al día"], ["Mode voiture, mains libres", "Hands-free car mode", "Modo coche, manos libres"], ["Toutes les langues incluses", "All languages included", "Todos los idiomas incluidos"]], true],
  ["Expert", "e", "Pour parler longtemps, chaque jour", "To speak at length, every day", "Para hablar mucho, cada día",
    [["Tout Premium", "Everything in Premium", "Todo Premium"], ["Jusqu'à 60 minutes de conversation par jour", "Up to 60 minutes of conversation a day", "Hasta 60 minutos de conversación al día"], ["Les voix les plus naturelles, plus longtemps", "The most natural voices, for longer", "Las voces más naturales, durante más tiempo"]]],
];

const faq = [
  ["NOE est-il gratuit ?", "Is NOE free?", "¿NOE es gratis?",
    "Tu essaies NOE gratuitement pendant 7 jours, puis l'abonnement continue à partir de 9,99 € par mois. Si tu annules au moins 24 heures avant la fin de l'essai, tu ne paies rien.",
    "You can try NOE free for 7 days. After that, your plan continues from $8.99 a month in the US. Cancel at least 24 hours before the trial ends and you pay nothing.",
    "Puedes probar NOE gratis durante 7 días. Después, la suscripción continúa desde 9,99 € al mes (8,99 $ en Estados Unidos). Si cancelas al menos 24 horas antes de que termine la prueba, no pagas nada."],
  ["À partir de quel niveau ?", "What level do I need?", "¿Desde qué nivel?",
    "Aucun : on peut commencer de zéro. L'italien, l'anglais, l'espagnol et l'allemand vont jusqu'au niveau C1 ; l'hébreu commence par l'alphabet et va jusqu'au B1.",
    "None: you can start from scratch. Spanish, French, Italian and German go up to C1, an advanced level. Hebrew starts with the alphabet and goes up to B1, an intermediate level.",
    "Ninguno: puedes empezar desde cero. El inglés, el italiano, el francés y el alemán llegan hasta el C1; el hebreo empieza por el alfabeto y llega hasta el B1."],
  ["Avec qui vais-je parler ?", "Who will I be talking to?", "¿Con quién voy a hablar?",
    "Avec des personnages animés par l'IA, pas avec de vraies personnes. Personne ne te juge : tu peux te tromper, recommencer et prendre ton temps.",
    "AI characters, not real people. Nobody is judging you, so you can make mistakes, start over and take your time.",
    "Con personajes de IA, no con personas reales. Nadie te juzga: puedes equivocarte, volver a empezar y tomarte tu tiempo."],
  ["Faut-il parler à voix haute ?", "Do I have to speak out loud?", "¿Hay que hablar en voz alta?",
    "C'est conseillé, c'est ce qui fait progresser le plus vite. Mais tu peux aussi écrire tes réponses, par exemple dans les transports.",
    "It's recommended, it's what makes you improve fastest. But you can also type your answers, on the bus or train for example.",
    "Es lo recomendable, es lo que más te hace progresar. Pero también puedes escribir tus respuestas, por ejemplo en el transporte."],
  ["Sur quels appareils ?", "On which devices?", "¿En qué dispositivos?",
    "Sur iPhone, depuis l'App Store (iOS 15 ou plus récent). Ta progression est liée à ton compte : tu la retrouves si tu changes d'iPhone.",
    "On iPhone, from the App Store (iOS 15 or later). Your progress is tied to your account, so it's still there if you change iPhones.",
    "En iPhone, desde el App Store (iOS 15 o posterior). Tu progreso está vinculado a tu cuenta: lo recuperas si cambias de iPhone."],
  ["Comment résilier un abonnement ?", "How do I cancel a subscription?", "¿Cómo cancelo una suscripción?",
    "À tout moment, depuis ton profil dans l'app, ou depuis les réglages d'abonnement de l'App Store si tu t'es abonné sur iPhone. Tu gardes l'accès jusqu'à la fin de la période payée.",
    "Anytime, from your profile in the app, or from your App Store subscription settings if you subscribed on iPhone. You keep access until the end of the paid period.",
    "Cuando quieras, desde tu perfil en la app, o desde los ajustes de suscripción del App Store si te suscribiste en el iPhone. Conservas el acceso hasta el final del periodo pagado."],
  ["Que faites-vous de mes données ?", "What do you do with my data?", "¿Qué hacéis con mis datos?",
    "Uniquement faire fonctionner tes cours : pas de publicité, pas de revente. Tu peux supprimer ton compte et toutes tes données depuis l'app, en un geste.",
    "Only run your lessons: no ads, no reselling. You can delete your account and all your data from the app in one tap.",
    "Solo hacer funcionar tus clases: sin publicidad ni reventa. Puedes borrar tu cuenta y todos tus datos desde la app, en un gesto."],
];

const HOME = {
  en: ["NOE: Learn Languages by Speaking | iPhone App", "Learn Spanish, French, Italian, German or Hebrew by speaking. Short lessons, instant feedback and AI characters who talk back. Try NOE free for 7 days."],
  fr: ["NOE : apprendre une langue en parlant | App iPhone", "Apprends l'italien, l'anglais, l'espagnol, l'allemand ou l'hébreu en parlant : leçons courtes, corrections immédiates, personnages qui te répondent. 7 jours gratuits."],
  es: ["NOE: aprende idiomas hablando | App para iPhone", "Aprende inglés, italiano, francés, alemán o hebreo hablando: lecciones cortas, corrección al instante y personajes que te responden. 7 días gratis."],
};
HOME.de = ["Sprachen lernen durch Sprechen: App mit KI-Gesprächen | NOE", "Englisch, Spanisch, Italienisch, Französisch oder Hebräisch sprechen lernen: kurze Lektionen, sofortige Korrektur und KI-Gespräche. 7 Tage kostenlos testen."];
const appLd = (l) => ({
  "@context": "https://schema.org", "@type": "MobileApplication", "@id": BASE + "#app", name: "NOE", alternateName: ["NOE: Learn Languages", "NOE Langues", "NOE: Sprachen lernen"], url: BASE + HOMES[l].slice(1), description: HOME[l][1],
  applicationCategory: "EducationalApplication", operatingSystem: "iOS 15.0 or later", downloadUrl: STORE, installUrl: STORE, sameAs: [STORE, "https://www.tiktok.com/@noe.langues"], inLanguage: l,
  offers: plans.map(([n, k]) => ({ "@type": "Offer", name: `${n} (monthly)`, price: PRICE[l][k][0].replace(/[^0-9.,]/g, "").replace(",", "."), priceCurrency: l === "en" ? "USD" : "EUR", url: STORE })),
  publisher: { "@type": "Organization", name: CO.name, legalName: CO.name, email: EMAIL, vatID: CO.vat, address: { "@type": "PostalAddress", streetAddress: CO.street, postalCode: "75008", addressLocality: "Paris", addressCountry: "FR" } },
});
const storeBtn = (cls = "btn primary") => `<a class="${cls}" href="${STORE}">${T("Télécharger sur l'App Store", "Download on the App Store", "Descargar en el App Store")}</a>`;

const homePage = (l) => { ONE = l; const out = page({
  file: HOMES[l].slice(1) + "index.html", lang: l, alts: HOMES, title: HOME[l][0], desc: HOME[l][1], ld: appLd(l),
  body: `${l === "en" ? `
<p class="suggest" data-suggest="fr" lang="fr" hidden><a href="/fr/">Voir NOE en français →</a></p><p class="suggest" data-suggest="es" lang="es" hidden><a href="/es/">Ver NOE en español →</a></p><p class="suggest" data-suggest="de" lang="de" hidden><a href="/de/">NOE auf Deutsch ansehen →</a></p>` : ""}
<section class="hero" aria-labelledby="h1">
  <div class="sky" aria-hidden="true"><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><i class="cloud c4"></i></div>
  <div class="wrap">
    <div class="hero-text">
      <div class="badge rise" style="--d:0s">${T("Disponible sur l'App Store", "Now on the App Store", "Ya en el App Store")}</div>
      <h1 id="h1" class="rise" style="--d:.08s">${T('Apprends une langue <span class="hl">en parlant</span>.', 'Learn a language <span class="hl">by speaking</span>.', 'Aprende un idioma <span class="hl">hablando</span>.')}</h1>
      <p class="lead rise" style="--d:.16s">${T("Dix minutes par jour : une leçon courte, corrigée tout de suite, puis une conversation à voix haute avec un personnage animé par l'IA. Italien, anglais, espagnol, allemand ou hébreu.",
    "Ten minutes a day: a short lesson, corrected instantly, then a spoken conversation with an AI character who talks back. Spanish, French, Italian, German or Hebrew.",
    "Diez minutos al día: una lección corta, corregida al instante, y una conversación en voz alta con un personaje de IA que te responde. Inglés, italiano, francés, alemán o hebreo.")}</p>
      <div class="cta rise" style="--d:.24s">
        ${storeBtn()}
      </div>
      <p class="small muted rise" style="--d:.32s">${T("7 jours gratuits, puis dès 9,99 € par mois. Annulable à tout moment.", "Free for 7 days, then from $8.99 a month. Cancel anytime.", "7 días gratis, después desde 9,99 € al mes. Cancela cuando quieras.")}</p>
    </div>
    <div class="hero-art">
      <div class="plane-wrap"><div class="plane">${PLANE.replace(/aria-label="[^"]*"/, `aria-label="${{ fr: "Lino, la mascotte de NOE, dans son avion", en: "Lino, the NOE mascot, in his plane", es: "Lino, la mascota de NOE, en su avión", de: "Lino, das Maskottchen von NOE, in seinem Flugzeug" }[l]}"`)}</div></div>
      <div class="phone">${shot(1, T("Conversation à voix haute en italien avec Marco, barista à Rome, dans NOE", "Speaking Italian out loud with Marco, a barista in Rome, in the NOE app", "Conversación en voz alta en italiano con Marco, camarero en Roma, en NOE"), ' fetchpriority="high"')}</div>
      ${hellos.map(([w, l], i) => `<span class="hello h${i + 1}" lang="${l}" aria-hidden="true">${w}</span>`).join("")}
    </div>
  </div>
</section>

<section class="langs" aria-label="${{ fr: "Langues", en: "Languages", es: "Idiomas", de: "Sprachen" }[l]}">
  <div class="wrap" data-r>
    <p class="eyebrow">${T("Cinq langues à apprendre depuis le français", "Five languages to learn", "Cinco idiomas para aprender")}</p>
    <ul>${ORDER[l].map((c, i) => { const [f, fr, en, es] = LANGS[c], w = `<span aria-hidden="true">${f}</span>${T(fr, en, es)}`, p = LEARN.find((x) => x.code === c); return `<li style="--i:${i}">${l === "en" ? `<a href="/${p.slug}/">${w}</a>` : w}</li>`; }).join("")}</ul>
  </div>
</section>

<section id="how" aria-labelledby="h-how">
  <div class="wrap">
    <div class="section-head" data-r>
      <p class="eyebrow">${T("Comment ça marche", "How it works", "Cómo funciona")}</p>
      <h2 id="h-how">${T("Trois étapes, dix minutes par jour", "Three steps, ten minutes a day", "Tres pasos, diez minutos al día")}</h2>
    </div>
    <ol class="steps">
      ${steps.map(([ic, a, b, c, da, db, dc], i) => `<li class="step" data-r style="--d:${i * 0.1}s"><span class="step-n">${i + 1}</span><div class="ico">${ic}</div><h3>${T(a, b, c)}</h3><p>${T(da, db, dc)}</p></li>`).join("\n      ")}
    </ol>
  </div>
</section>

<section id="fonctionnalites" class="feat-sec" aria-labelledby="h-feat">
  <div class="wrap">
    <div class="section-head" data-r>
      <p class="eyebrow">${T("L'app", "The app", "La app")}</p>
      <h2 id="h-feat">${T("Tout pour oser parler", "Everything you need to start speaking", "Todo para atreverte a hablar")}</h2>
    </div>
    <div class="features">
      ${features.map(([i, a, b, c, da, db, dc], k) => `<article class="feature${k % 2 ? " rev" : ""}" data-r>
        <div class="feature-shot">${shot(i, `NOE: ${T(a, b, c)}`, ' loading="lazy"')}</div>
        <div class="feature-text"><span class="num">0${k + 1}</span><h3>${T(a, b, c)}</h3><p>${T(da, db, dc)}</p></div>
      </article>`).join("\n      ")}
    </div>
    <div class="extras">
      ${extras.map(([ic, a, b, c, da, db, dc], i) => `<article class="extra" data-r style="--d:${(i % 3) * 0.08}s"><div class="ico">${ic}</div><h3>${T(a, b, c)}</h3><p>${T(da, db, dc)}</p></article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="plans-wrap" id="plans" aria-labelledby="h-plans">
  <div class="wrap">
    <div class="section-head" data-r>
      <p class="eyebrow">${T("Formules", "Plans", "Planes")}</p>
      <h2 id="h-plans">${T("Choisis ta formule, les 7 premiers jours sont gratuits", "Pick your plan, the first 7 days are free", "Elige tu plan, los 7 primeros días son gratis")}</h2>
    </div>
    <div class="plans">
      ${plans.map(([n, k, sa, sb, sc, items, star], i) => `<article class="plan${star ? " star" : ""}" data-r style="--d:${i * 0.1}s">
        ${star ? `<span class="plan-tag">${T("Pour bien commencer", "Best place to start", "Para empezar")}</span>` : ""}
        <h3>${n}</h3><p class="muted">${T(sa, sb, sc)}</p>
        <p class="price"><b>${PRICE[l][k][0]}</b> ${T("par mois", "a month", "al mes")}<br><span class="muted">${T("ou", "or", "o")} ${PRICE[l][k][1]} ${T("par an", "a year", "al año")}</span></p>
        <ul class="ticks">${items.map(([x, y, z]) => `<li>${T(x, y, z)}</li>`).join("")}</ul>
      </article>`).join("\n      ")}
    </div>
    <p class="muted small" data-r>${T("Chaque formule commence par 7 jours gratuits. L'abonnement se renouvelle ensuite automatiquement, sauf si tu l'annules au moins 24 heures avant la fin de la période. Prix de l'App Store en zone euro, variables selon le pays.",
    "Every plan starts with a 7-day free trial, then renews automatically unless you cancel at least 24 hours before the end of the period. US App Store prices; they vary by country.",
    "Cada plan empieza con 7 días gratis. Después se renueva automáticamente, salvo que lo canceles al menos 24 horas antes del final del periodo. Precios del App Store en la zona euro (en Estados Unidos, desde 8,99 $ al mes); varían según el país.")}</p>
  </div>
</section>

<section id="faq" aria-labelledby="h-faq">
  <div class="wrap narrow">
    <div class="section-head" data-r>
      <p class="eyebrow">FAQ</p>
      <h2 id="h-faq">${T("Questions fréquentes", "Frequently asked questions", "Preguntas frecuentes")}</h2>
    </div>
    <div class="faq">
      ${faq.map(([a, b, c, da, db, dc]) => `<details data-r><summary>${T(a, b, c)}</summary><p>${T(da, db, dc)}</p></details>`).join("\n      ")}
    </div>
    <p class="faq-more" data-r>${T(`D'autres questions ? <a href="/aide.html#fr">Toute l'aide</a> ou ${mail}.`, `More questions? <a href="/aide.html#en">Full help</a> or ${mail}.`, `¿Más preguntas? <a href="/aide.html#es">Toda la ayuda</a> o ${mail}.`)}</p>
  </div>
</section>

${l === "en" ? `<section aria-labelledby="h-guides"><div class="wrap"><div class="section-head" data-r><p class="eyebrow">Free guides</p><h2 id="h-guides">Start speaking before you download</h2></div><div class="gcards">${["order-coffee-in-italian", "hebrew-alphabet", "ser-vs-estar", "order-food-in-french", "der-die-das", "practice-speaking-a-language-alone"].map((x) => guideCard(GUIDES.find((g) => g.slug === x))).join("")}</div><p class="faq-more"><a href="/guides/">See all guides</a></p></div></section>

` : ""}<section class="band" id="contact" aria-labelledby="h-band">
  <div class="wrap" data-r>
    <div class="band-plane" aria-hidden="true">${PLANE.replace(/role="img"[^>]*aria-label="[^"]*"/, 'aria-hidden="true"')}</div>
    <h2 id="h-band">${T("Prêt à parler ?", "Ready to speak?", "¿Listo para hablar?")}</h2>
    <p>${T("Ta première leçon prend cinq minutes. Lino t'attend.", "Your first lesson takes five minutes. Lino is waiting.", "Tu primera lección dura cinco minutos. Lino te espera.")}</p>
    <div class="cta center">${storeBtn("btn sun")}</div>
    <p class="band-contact">${T("Une question, un partenariat, la presse : ", "Questions, partnerships, press: ", "Preguntas, colaboraciones, prensa: ")}${mail}</p>
  </div>
</section>
`,
}); ONE = null; return out; };

// Pages par langue, en anglais (marché américain) : programme réel et extrait de leçon.
const LEARN = [
  { code: "es", slug: "learn-spanish", name: "Spanish", top: "C1", title: "Learn Spanish by Speaking: App With AI Conversations | NOE", lead: "Learn Spanish by saying it: ordering, asking, telling stories, out loud and from day one.",
    q: ["Do you teach Spanish from Spain or Latin America?", "NOE teaches the Spanish spoken in Spain, including vosotros. Lessons point out Latin American usage, such as ustedes and local vocabulary, when it helps. If you only want Latin American Spanish, know that it isn't the main variety here."] },
  { code: "fr", slug: "learn-french", name: "French", top: "C1", title: "Learn French by Speaking: App With AI Conversations | NOE", lead: "French sounds nothing like it's spelled. NOE has you hear it and say it from the very first unit.",
    q: ["Which French do you teach?", "Standard, everyday French from France, the way people speak in Paris or Lyon today. The course is written for English speakers, so it explains what works differently from English."] },
  { code: "it", slug: "learn-italian", name: "Italian", top: "C1", title: "Learn Italian by Speaking: App With AI Conversations | NOE", lead: "Order a coffee in Rome, find your platform, chat with Nonna Rosa: learn Italian by using it.",
    q: ["Can I learn enough Italian for a trip?", "The first units cover greetings, ordering, prices and finding your way. Travel gets its own unit at A2, with tickets, timetables and hotels. Start a few weeks before you leave and practice the café scene out loud."] },
  { code: "de", slug: "learn-german", name: "German", top: "C1", title: "Learn German by Speaking: App With AI Conversations | NOE", lead: "Cases and word order make sense when you use them. Learn German in short steps, then say it out loud.",
    q: ["Is German grammar hard to learn this way?", "You meet it one step at a time. The first levels bring in genders, cases and word order through short dialogues, and corrections explain the rule instead of just giving the answer. The course teaches standard German as spoken in Germany."] },
  { code: "he", slug: "learn-hebrew", name: "Hebrew", top: "B1", title: "Learn Hebrew: Alphabet, Reading and Speaking App | NOE", lead: "Start with the alef-bet, read your first words, then speak modern Israeli Hebrew.",
    q: ["Do I need to know the Hebrew alphabet first?", "No. The course starts with the 22 letters and the vowel marks, a few at a time, with words you can use right away. It then teaches you to read without vowels, the way Hebrew is written in Israel. This is modern Hebrew, not biblical Hebrew."] },
];
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const bracket = (m) => m.match(/^(.*?)\s*\[(.+)\]$/);
const dialogue = (dlg, code) => `<div class="dialogue">${dlg.map(([who, t, en]) => { const m = bracket(en), rtl = code === "he"; return `<div class="line"><div class="line-top"><b>${esc(who)}</b><button type="button" class="say-btn" data-say="${esc(t).replace(/"/g, "&quot;")}" data-lang="${VOICE[code]}" hidden>Listen</button></div><p class="say" lang="${code}"${rtl ? ' dir="rtl"' : ""}>${esc(t)}</p>${m ? `<p class="translit">${esc(m[2])}</p>` : ""}<p class="muted">${esc(m ? m[1] : en)}</p></div>`; }).join("")}</div>`;
const vocab = (v, code) => `<dl class="facts">${v.map(([w, m]) => { const x = bracket(m); return `<div><dt lang="${code}"${code === "he" ? ' dir="auto"' : ""}>${esc(w)}</dt><dd>${esc(x ? `${x[1]} (${x[2]})` : m)}</dd></div>`; }).join("")}</dl>`;
const VOICE = { it: "it-IT", es: "es-ES", fr: "fr-FR", de: "de-DE", he: "he-IL" };
// Écoute (voix du téléphone, seulement si une voix existe pour la langue) et exercices.
const GUIDE_JS = `<script>
(function () {
  var S = window.speechSynthesis, bs = document.querySelectorAll(".say-btn");
  function voice(l) { return S.getVoices().filter(function (v) { var x = v.lang.replace("_", "-").toLowerCase(), y = l.toLowerCase(); return x === y || x.slice(0, 2) === y.slice(0, 2) || (y === "he-il" && x.slice(0, 2) === "iw"); })[0]; }
  function show() { for (var i = 0; i < bs.length; i++) if (voice(bs[i].getAttribute("data-lang"))) bs[i].hidden = false; }
  if (S && bs.length) { show(); S.onvoiceschanged = show;
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { var l = this.getAttribute("data-lang"), u = new SpeechSynthesisUtterance(this.getAttribute("data-say")); u.lang = l; u.voice = voice(l) || null; u.rate = .9; S.cancel(); S.speak(u); }; }
  var qs = document.querySelectorAll(".quiz-q");
  for (var q = 0; q < qs.length; q++) (function (box) { var os = box.querySelectorAll("button"), out = box.querySelector(".why");
    for (var k = 0; k < os.length; k++) os[k].onclick = function () { var ok = this.hasAttribute("data-ok"); this.className = ok ? "ok" : "ko"; out.hidden = false; out.textContent = (ok ? "Correct. " : "Not quite. ") + out.getAttribute("data-why"); }; })(qs[q]);
})();
</script>`;
const guideCard = (g) => `<a class="gcard" href="/guides/${g.slug}/"><span class="eyebrow">${g.code ? `${LANGS[g.code][0]} ${LANGS[g.code][2]}` : "🗣️ Any language"}</span><b>${g.h1}</b></a>`;
const learnPage = (c) => { ONE = "en"; const C = COURSES[c.code], S = C.sample, rtl = c.code === "he" ? ' dir="rtl"' : "";
  const desc = `${c.code === "he" ? "Learn modern Hebrew from the alphabet up" : `Learn ${c.name} by speaking`}: ${C.lessons} short lessons from zero to ${c.top}, and AI characters who talk back. Free for 7 days.`;
  const cta = storeBtn();
  const out = page({ file: `${c.slug}/index.html`, lang: "en", title: c.title, desc,
    ld: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "NOE", item: BASE }, { "@type": "ListItem", position: 2, name: `Learn ${c.name}`, item: `${BASE}${c.slug}/` }] },
    body: `<article class="doc learn"><div class="wrap">
<p class="eyebrow"><a href="/">NOE</a> · ${LANGS[c.code][0]} ${c.name}</p>
<h1>Learn ${c.name} by speaking</h1>
<p class="lead">${c.lead} ${C.lessons} short lessons take you from zero to ${c.top}, ${c.top === "C1" ? "an advanced level" : "an intermediate level"}.</p>
<div class="cta">${cta}</div>
<p class="small muted">Free for 7 days, then from $8.99 a month in the US. Cancel anytime.</p>
<h2>Try a real lesson: ${esc(S.title)}</h2>
<p>This dialogue comes straight from the app. Read each line out loud${c.code === "he" ? "; the pronunciation is in italics" : ""}.</p>
${dialogue(S.dlg, c.code)}
<h3>Words from this lesson</h3>
${vocab(S.vocab, c.code)}
<p>In the app, you hear the lines, do exercises that explain your mistakes, then play a scene like this one with an AI character.</p>
<h2>What the ${c.name} course covers</h2>
${C.levels.map((v) => `<section class="level"><h3><span class="lv">${v.cecr}</span> ${esc(v.t)}</h3><p>${esc(v.goal)}</p><ul>${v.units.map((u) => `<li><b>${esc(u.t)}</b>: ${esc(u.goal.charAt(0).toLowerCase() + u.goal.slice(1))}</li>`).join("")}</ul></section>`).join("\n")}
${GUIDES.some((g) => g.code === c.code) ? `<h2>Free ${c.name} guides</h2>
<div class="gcards">${GUIDES.filter((g) => g.code === c.code).map(guideCard).join("")}</div>` : ""}
<h2>Questions</h2>
<h3>${c.q[0]}</h3><p>${c.q[1]}</p>
<h3>Who do I talk to?</h3><p>AI characters, not real people. You speak or type, they answer out loud and gently correct you. Premium includes up to 20 minutes of conversation a day, Expert up to 60.</p>
<h3>How long does a lesson take?</h3><p>Plan about ten minutes for a short daily session, or 20 to 30 minutes to move faster through the course.</p>
<div class="cta">${cta}</div>
<h2>Learn another language</h2>
<p class="more">${LEARN.filter((x) => x !== c).map((x) => `<a href="/${x.slug}/">${LANGS[x.code][0]} ${x.name}</a>`).join("")}</p>
</div></article>${GUIDE_JS}` });
  ONE = null; return out; };

const PUB = "2026-12-29"; // date de première publication des guides ; g.updated la remplace pour la mise à jour
const org = { "@type": "Organization", "@id": BASE + "#publisher", name: "NOE", url: BASE, logo: BASE + "assets/noe-256.png", parentOrganization: { "@type": "Organization", name: CO.name }, sameAs: [STORE, "https://www.tiktok.com/@noe.langues"] };
const crumbs = (...xs) => ({ "@type": "BreadcrumbList", itemListElement: [["NOE", ""], ...xs].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: BASE + p })) });
const guidePage = (g) => { ONE = "en"; const L = g.lesson && GL[g.lesson], c = LEARN.find((x) => x.code === g.code), upd = g.updated || PUB, url = `guides/${g.slug}/`;
  const out = page({ file: url + "index.html", lang: "en", title: g.title, desc: g.desc.replace(/"/g, "&quot;"),
    ld: { "@context": "https://schema.org", "@graph": [{ "@type": "Article", headline: g.h1, description: g.desc, url: BASE + url, mainEntityOfPage: BASE + url, inLanguage: "en-US", image: BASE + "assets/share.jpg", datePublished: PUB, dateModified: upd, author: org, publisher: org }, crumbs(["Guides", "guides/"], [g.h1, url])] },
    body: `<article class="doc learn guide"><div class="wrap">
<p class="eyebrow"><a href="/guides/">Guides</a>${c ? ` · <a href="/${c.slug}/">${LANGS[g.code][0]} ${c.name}</a>` : ""}</p>
<h1>${g.h1}</h1>
<p class="byline small muted">By <a href="/about/">NOE</a> · Updated <time datetime="${upd}">${new Date(upd + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time></p>
<p class="answer">${g.answer}</p>
${g.body}
<h2>Where English speakers slip</h2>
<p>${g.slip}</p>
${L ? `<h2>Practice out loud</h2>
<p>This dialogue comes from the NOE course. Read both parts, then cover one and answer from memory.${g.code === "he" ? " The pronunciation is in italics." : ""}</p>
${dialogue(L.dlg, g.code)}
<h2>Words to keep</h2>
${vocab(L.vocab.slice(0, 12), g.code)}` : ""}
${g.quiz ? `<h2>Check yourself</h2>
${g.quiz.map(([q, os, ok, why]) => `<div class="quiz-q"><p><b>${q}</b></p><div class="opts">${os.map((o, i) => `<button type="button"${i === ok ? " data-ok" : ""}>${o}</button>`).join("")}</div><p class="why" data-why="${why.replace(/"/g, "&quot;")}" hidden role="status"></p></div>`).join("")}
<noscript><p>Answers: ${g.quiz.map(([, os, ok]) => os[ok]).join("; ")}.</p></noscript>` : ""}
<aside class="gcta"><h2>${c ? `Say it to someone who answers` : "Try it with someone who answers"}</h2><p>In NOE, you play scenes like this out loud with an AI character who replies and gently corrects you. Free for 7 days, then from $8.99 a month in the US.</p><div class="cta">${storeBtn()}${c ? `<a class="btn" href="/${c.slug}/">See the ${c.name} course</a>` : ""}</div></aside>
<h2>Read next</h2>
<div class="gcards">${g.related.map((x) => guideCard(GUIDES.find((y) => y.slug === x))).join("")}</div>
</div></article>${GUIDE_JS}` });
  ONE = null; return out; };
const guidesIndex = () => { ONE = "en"; const out = page({ file: "guides/index.html", lang: "en", title: "Free Language Guides: Speak From the First Day | NOE", desc: "Short, practical guides to Hebrew, Italian, Spanish, French and German: real dialogues to read out loud, common mistakes and quick exercises.",
  ld: { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", name: "Free language guides", url: BASE + "guides/", publisher: org }, crumbs(["Guides", "guides/"])] },
  body: `<article class="doc learn"><div class="wrap"><p class="eyebrow"><a href="/">NOE</a></p><h1>Free language guides</h1><p class="lead">Each guide answers one question, gives you a dialogue to say out loud and points out the mistake English speakers usually make. You don't need the app to use them.</p>
${[...LEARN.filter((c) => GUIDES.some((g) => g.code === c.code)).sort((a, b) => GUIDES.filter((g) => g.code === b.code).length - GUIDES.filter((g) => g.code === a.code).length).map((c) => [`${LANGS[c.code][0]} ${c.name}`, GUIDES.filter((g) => g.code === c.code), c]), ["🗣️ Any language", GUIDES.filter((g) => !g.code)]].map(([t, gs, c]) => `<h2>${t}</h2><div class="gcards">${gs.map(guideCard).join("")}</div>${c ? `<p class="small"><a href="/${c.slug}/">See the full ${c.name} course</a></p>` : ""}`).join("\n")}
</div></article>` }); ONE = null; return out; };
const aboutPage = () => { ONE = "en"; const out = page({ file: "about/index.html", lang: "en", title: "About NOE: The App for Learning Languages by Speaking", desc: "What NOE is, which languages and levels it covers, what it costs, how the lessons are made and who publishes it.",
  ld: { "@context": "https://schema.org", "@graph": [{ "@type": "AboutPage", url: BASE + "about/", name: "About NOE", mainEntity: org }, crumbs(["About NOE", "about/"])] },
  body: `<article class="doc learn"><div class="wrap"><p class="eyebrow"><a href="/">NOE</a></p><h1>About NOE</h1>
<p class="answer">NOE is an iPhone app for learning a language by speaking. Each day you take a short lesson, get your answers corrected, then talk out loud with an AI character.</p>
<h2>The facts</h2>
<dl class="facts"><div><dt>Languages for English speakers</dt><dd>Spanish, French, Italian, German, Hebrew</dd></div><div><dt>Levels</dt><dd>From zero to C1; Hebrew to B1</dd></div><div><dt>App languages</dt><dd>English, French, Spanish, German</dd></div><div><dt>Device</dt><dd>iPhone, iOS 15 or later</dd></div><div><dt>Free trial</dt><dd>7 days</dd></div><div><dt>US price</dt><dd>Premium $8.99 a month or $79.99 a year; Expert $17.99 a month or $129.99 a year</dd></div><div><dt>Conversation time</dt><dd>Up to 20 minutes a day with Premium, up to 60 with Expert</dd></div><div><dt>Publisher</dt><dd>GBH, Paris, France</dd></div></dl>
<h2>Who it's for</h2>
<p>People who want to speak, not only recognize words, and who would rather make their first mistakes in private. It isn't for you if you want live lessons with a human teacher, an Android app or a course that's free for good.</p>
<h2>How the lessons and guides are made</h2>
<p>Lessons are written in advance with the help of AI, then checked for accuracy in a separate pass. During a conversation, an AI model writes the character's replies and corrections, so they can sometimes be wrong. Our <a href="/guides/">free guides</a> are adapted from the lessons.</p>
<p>Found a mistake? Write to ${mail} and we'll fix it.</p>
<h2>Press and partnerships</h2>
<p>We're happy to give reviewers and teachers free access, with no conditions on what they write. Contact ${mail}.</p>
<div class="cta">${storeBtn()}<a class="btn" href="/guides/">Read the free guides</a></div>
</div></article>` }); ONE = null; return out; };

// Pages de texte en trois langues : un bloc par langue, le script affiche celle choisie.
const docPage = (file, title, desc, blocks) => page({ file, title, desc, body: `<article class="doc"><div class="wrap">\n${L3.map((l) => `<div data-l="${l}" lang="${l}">${blocks[l]}</div>`).join("\n")}\n</div></article>` });
const sections = (secs) => secs.map(([h, html]) => `<h2>${h}</h2>\n${fixApp(html)}`).join("\n");
const LAST = { fr: "Dernière mise à jour", en: "Last updated", es: "Última actualización", de: "Zuletzt aktualisiert" };

const help = docPage("aide.html", "Help and support — NOE", "NOE help: sign-in, microphone, voices, reminders, subscription, progress and account deletion. Contact: " + EMAIL, Object.fromEntries(L3.map((l) => {
  const H = LEGAL.HELP[l];
  const contactBox = { fr: ["Nous écrire", "Réponse sous deux jours ouvrés."], en: ["Email us", "We reply within two business days."], es: ["Escríbenos", "Respondemos en dos días laborables."], de: ["Schreib uns", "Wir antworten innerhalb von zwei Arbeitstagen."] }[l];
  return [l, `<p class="eyebrow">${{ fr: "Assistance", en: "Support", es: "Soporte", de: "Support" }[l]}</p><h1>${H.title}</h1><p class="lead">${fixApp(H.intro)}</p>
<div class="help-contact"><div><b>${contactBox[0]}</b><br><span class="big">${mail}</span><br><span class="muted">${contactBox[1]}</span></div></div>
${sections(H.sections)}`];
})));

const SITE_PRIV = {
  fr: ["Ce site (noelang.app)", "Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. L'hébergeur (GitHub Pages) reçoit l'adresse IP de votre appareil pour afficher les pages et peut la garder brièvement dans ses journaux, pour la sécurité. Les polices sont hébergées sur ce site. Votre choix de langue reste dans votre navigateur."],
  en: ["This website (noelang.app)", "This website sets no cookies and uses no analytics. The host (GitHub Pages) receives your device's IP address to serve the pages and may keep it briefly in its logs for security. Fonts are hosted on this site. Your language choice stays in your browser."],
  es: ["Este sitio (noelang.app)", "Este sitio no usa cookies ni herramientas de medición de audiencia. El alojamiento (GitHub Pages) recibe la dirección IP de tu dispositivo para mostrar las páginas y puede guardarla brevemente en sus registros, por seguridad. Las fuentes se alojan en este sitio. Tu elección de idioma se queda en tu navegador."],
  de: ["Diese Website (noelang.app)", "Diese Website setzt keine Cookies und verwendet keine Analysetools. Der Hoster (GitHub Pages) erhält die IP-Adresse deines Geräts, um die Seiten auszuliefern, und kann sie aus Sicherheitsgründen kurzzeitig in seinen Protokollen speichern. Die Schriften werden auf dieser Website gehostet. Deine Sprachauswahl bleibt in deinem Browser."],
};
const privacy = docPage("confidentialite.html", "Privacy policy — NOE", "NOE privacy policy: data used, purposes, providers, retention, your rights and account deletion.", Object.fromEntries(L3.map((l) => {
  const P = LEGAL.PRIVACY[l];
  return [l, `<p class="eyebrow">${LAST[l]}${l === "fr" ? " :" : ":"} ${LEGAL.UPDATED[l]}</p><h1>${P.title}</h1><p class="lead">${fixApp(P.intro)}</p>
${sections(P.sections)}
<h2>${SITE_PRIV[l][0]}</h2><p>${SITE_PRIV[l][1]}</p>`];
})));

const factRows = (l) => {
  const k = { fr: ["Dénomination", "Forme", "Capital social", "Siège social", "Immatriculation", "N° de TVA", "Directeur de la publication", "président"],
    en: ["Legal name", "Legal form", "Share capital", "Registered office", "Registration", "VAT number", "Publication director", "President"],
    es: ["Denominación", "Forma jurídica", "Capital social", "Domicilio social", "Registro", "N.º de IVA", "Director de la publicación", "presidente"],
    de: ["Firma", "Rechtsform", "Gesellschaftskapital", "Sitz", "Registereintrag", "USt-IdNr.", "Vertreten durch und verantwortlich für den Inhalt", "Präsident"] }[l];
  return `<dl class="facts">
  <div><dt>${k[0]}</dt><dd>${CO.name}</dd></div><div><dt>${k[1]}</dt><dd>${CO.form[l]}</dd></div><div><dt>${k[2]}</dt><dd>${CO.capital[l]}</dd></div>
  <div><dt>${k[3]}</dt><dd>${CO.street}, ${CO.city}, ${{ es: "Francia", de: "Frankreich" }[l] || "France"}</dd></div><div><dt>${k[4]}</dt><dd>${CO.rcs} · SIRET ${CO.siret}</dd></div>
  <div><dt>${k[5]}</dt><dd>${CO.vat}</dd></div><div><dt>${k[6]}</dt><dd>${CO.president}, ${k[7]}</dd></div><div><dt>${{ es: "Contacto", de: "Kontakt" }[l] || "Contact"}</dt><dd>${mail}</dd></div></dl>`;
};
const LG = {
  fr: { t: "Mentions légales", ed: "Éditeur", host: "Hébergement", hostTxt: "GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.", ip: "Propriété intellectuelle",
    ipTxt: "Le nom NOE, la mascotte Lino, les textes, les leçons et les visuels appartiennent à GBH. Toute reproduction sans autorisation écrite est interdite. La police Nunito est utilisée sous licence SIL Open Font License." },
  en: { t: "Legal notice", ed: "Publisher", host: "Hosting", hostTxt: "GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.", ip: "Intellectual property",
    ipTxt: "The NOE name, the Lino mascot, texts, lessons and visuals belong to GBH. Any reproduction without written permission is prohibited. The Nunito typeface is used under the SIL Open Font License." },
  es: { t: "Aviso legal", ed: "Editor", host: "Alojamiento", hostTxt: "GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos.", ip: "Propiedad intelectual",
    ipTxt: "El nombre NOE, la mascota Lino, los textos, las lecciones y los elementos visuales pertenecen a GBH. Queda prohibida cualquier reproducción sin autorización escrita. La fuente Nunito se usa bajo la licencia SIL Open Font License." },
  de: { t: "Impressum", ed: "Anbieter", host: "Hosting", hostTxt: "GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.", ip: "Geistiges Eigentum",
    ipTxt: "Die Rechte am Namen NOE, am Maskottchen Lino sowie an Texten, Lektionen und Bildern liegen bei GBH. Jede Vervielfältigung ohne schriftliche Genehmigung ist untersagt. Die Schrift Nunito wird unter der SIL Open Font License verwendet." },
};
const legal = docPage("mentions-legales.html", "Legal notice — NOE", "Legal notice for NOE, an app published by GBH (SAS, Paris trade register 934 041 229).", Object.fromEntries(L3.map((l) => [l,
  `<p class="eyebrow">NOE · GBH</p><h1>${LG[l].t}</h1><p class="lead">${editor[l]}</p><h2>${LG[l].ed}</h2>${factRows(l)}<h2>${LG[l].host}</h2><p>${LG[l].hostTxt}</p><h2>${LG[l].ip}</h2><p>${LG[l].ipTxt}</p>`])));

const notFound = page({
  file: "404.html", title: "Page not found — NOE", desc: "This page doesn't exist.", noindex: true,
  body: `<article class="doc center-doc"><div class="wrap"><div class="lost" aria-hidden="true">${PLANE.replace(/role="img"[^>]*aria-label="[^"]*"/, 'aria-hidden="true"')}</div><h1>${T("Lino s'est perdu", "Lino got lost", "Lino se ha perdido")}</h1><p>${T("Cette page n'existe pas ou a été déplacée.", "This page doesn't exist or has moved.", "Esta página no existe o se ha movido.")}</p><p><a class="btn primary" href="/">${T("Retour à l'accueil", "Back to home", "Volver al inicio")}</a></p></div></article>`,
});

const put = (dir, html) => { if (dir) mkdirSync(dir, { recursive: true }); writeFileSync(`${dir ? dir + "/" : ""}index.html`, html); };
put("", homePage("en")); put("fr", homePage("fr")); put("es", homePage("es")); put("de", homePage("de"));
for (const c of LEARN) put(c.slug, learnPage(c));
put("guides", guidesIndex()); put("about", aboutPage());
for (const g of GUIDES) put(`guides/${g.slug}`, guidePage(g));
const INDEXNOW = "a7c41f0e93d84b6db2e5f1709c3a6e58"; // clé publique IndexNow (Bing et partenaires), voir .github/workflows/indexnow.yml
writeFileSync(`${INDEXNOW}.txt`, INDEXNOW);
writeFileSync("aide.html", help);
writeFileSync("confidentialite.html", privacy);
writeFileSync("mentions-legales.html", legal);
writeFileSync("404.html", notFound);
writeFileSync("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "fr/", "es/", "de/", ...LEARN.map((c) => c.slug + "/"), "guides/", ...GUIDES.map((g) => `guides/${g.slug}/`), "about/", "aide.html", "confidentialite.html", "mentions-legales.html"].map((p) => `  <url><loc>${BASE}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
if (DOMAIN) writeFileSync("CNAME", DOMAIN + "\n"); else if (existsSync("CNAME")) rmSync("CNAME");
writeFileSync(".nojekyll", "");
console.log(`Site construit pour ${BASE} (contact : ${EMAIL})`);
if (MISSING.size) { console.error("Allemand manquant :\n" + JSON.stringify([...MISSING], null, 1)); process.exitCode = 1; }
writeFileSync("google215b506226d8c5c1.html", "google-site-verification: google215b506226d8c5c1.html"); // Search Console : ne pas retirer
