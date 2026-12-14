// Eloria website: language switch (English / French), visitor's system detection and
// direct links to the files of the latest GitHub release. Without JavaScript, or when the
// GitHub API is unavailable, every download button still opens the releases page.

const REPO = "a-dera/eloria";
const RELEASES = `https://github.com/${REPO}/releases/latest`;

/* ---------- Translations ---------- */

const FR = {
  "nav.features": "Fonctionnalités",
  "nav.zotero": "Zotero",
  "nav.download": "Télécharger",
  "nav.docs": "Documentation",
  "hero.eyebrow": "Libre et gratuit · licence MIT",
  "hero.title": "Vos connaissances, <em>joliment reliées.</em>",
  "hero.lead": "Un espace de travail personnel pour la recherche, l'écriture et le savoir. Lisez votre bibliothèque Zotero, rédigez vos fiches de lecture, reliez vos idées et écrivez votre thèse, dans de simples fichiers Markdown qui restent sur votre ordinateur.",
  "hero.cta": "Télécharger Eloria",
  "hero.source": "Voir le code source",
  "hero.note": "Windows · macOS · Linux",
  "strip.files.t": "De simples fichiers",
  "strip.files.d": "Markdown et LaTeX dans un dossier qui vous appartient. Compatible avec Obsidian.",
  "strip.offline.t": "Hors ligne d'abord",
  "strip.offline.d": "Tout fonctionne sans connexion. Les services en ligne sont facultatifs.",
  "strip.zotero.t": "Zotero au centre",
  "strip.zotero.d": "Un miroir en lecture seule de votre bibliothèque. Eloria n'écrit jamais dans Zotero.",
  "strip.ai.t": "Une IA honnête",
  "strip.ai.d": "Facultative. Chaque référence qu'elle cite doit exister dans votre bibliothèque.",
  "features.kicker": "Un seul espace, de la lecture à l'écriture",
  "features.title": "Pensé pour celles et ceux qui lisent, réfléchissent et écrivent.",
  "features.lead": "Étudiants, chercheurs, auteurs. Eloria suit le chemin d'une idée : la source que vous lisez, la note que vous prenez, les liens que vous tissez, le chapitre que vous écrivez.",
  "f.read.tag": "Lire",
  "f.read.title": "Des fiches de lecture qui savent d'où elles viennent.",
  "f.read.body": "Ajoutez des références par DOI, titre, PDF ou BibTeX. Lisez et annotez vos PDF dans le lecteur intégré ; vos surlignages Zotero arrivent dans la fiche, et ce que vous écrivez autour n'est jamais écrasé.",
  "f.read.l1": "Matrice de recherche et revues de littérature",
  "f.read.l2": "Indices de fiabilité des sources",
  "f.read.l3": "Citations avec numéros de page, affichées pendant la frappe",
  "f.connect.tag": "Relier",
  "f.connect.title": "Voyez comment vos idées tiennent ensemble.",
  "f.connect.body": "Liens et rétroliens, graphe du coffre, concepts, thèmes, entités et taxonomie personnelle. La carte des connaissances montre ce que vous savez, et où sont les manques.",
  "f.connect.l1": "Mentions non reliées, un clic pour les relier",
  "f.connect.l2": "Propriétés typées et vues enregistrées",
  "f.connect.l3": "Kanban, base de notes, journal quotidien",
  "f.write.tag": "Écrire",
  "f.write.title": "Des notes à la thèse terminée.",
  "f.write.body": "Markdown avec aperçu en direct, tableaux modifiables, formules et diagrammes Mermaid. Un éditeur LaTeX avec compilation locale et SyncTeX. Convertissez vos chapitres en LaTeX et assemblez tout le manuscrit dans l'espace thèse.",
  "f.write.l1": "Objectif de mots par chapitre",
  "f.write.l2": "Export Word, ODT, LaTeX et PDF avec Pandoc",
  "f.write.l3": "Bibliographie produite à partir de ce que vous citez",
  "z.kicker": "Zotero et IA, avec rigueur",
  "z.title": "Votre bibliothèque fait foi.",
  "z.c1.t": "Miroir en lecture seule",
  "z.c1.d": "Eloria lit une copie de votre base Zotero ou passe par l'API locale de Zotero. Votre bibliothèque n'est jamais modifiée.",
  "z.c2.t": "Aucune référence inventée",
  "z.c2.d": "Quand l'IA cite un travail, la clé de citation doit exister dans votre coffre ou votre bibliothèque. Sinon elle est retirée ou signalée, jamais présentée comme réelle.",
  "z.c3.t": "Vos clés, votre choix",
  "z.c3.d": "L'IA est facultative et fonctionne avec Anthropic, OpenAI ou un service compatible. Les clés d'API restent dans le coffre d'identifiants du système, jamais dans un fichier.",
  "z.c4.t": "À votre image",
  "z.c4.d": "Thèmes, raccourcis, commandes personnalisées, extensions JavaScript (rien ne s'exécute sans votre accord) et un serveur MCP pour les assistants IA.",
  "d.kicker": "Télécharger",
  "d.title": "Gratuit, sur tous les ordinateurs.",
  "d.lead": "Des installeurs natifs pour Windows, macOS et Linux, sur Intel, AMD et ARM.",
  "d.win.req": "Windows 10 et 11",
  "d.win.x64": "Intel / AMD (x64)",
  "d.win.arm": "ARM64 (Snapdragon)",
  "d.win.msi": "Paquet MSI (x64)",
  "d.mac.req": "macOS 10.15 ou plus récent",
  "d.mac.arm": "Apple Silicon (puces M)",
  "d.mac.intel": "Intel",
  "d.mac.which": "Vous hésitez ? Menu Pomme › À propos de ce Mac › Puce.",
  "d.linux.req": "x64, avec WebKitGTK 4.1",
  "d.linux.any": "Toutes distributions",
  "d.linux.rpm": "Fedora, openSUSE (.rpm)",
  "d.unsigned.t": "Premier lancement : un avertissement de sécurité est normal",
  "d.unsigned.d": "Eloria est un projet libre indépendant et ses installeurs ne sont pas encore signés. Votre système peut vous avertir la première fois.",
  "d.unsigned.win": "SmartScreen affiche « Windows a protégé votre ordinateur ». Choisissez Informations complémentaires › Exécuter quand même.",
  "d.unsigned.mac": "ouvrez Eloria une fois, puis allez dans Réglages Système › Confidentialité et sécurité et choisissez Ouvrir quand même. Ou, dans le Terminal :",
  "d.unsigned.sums": "Chaque version publie l'empreinte SHA-256 de chaque fichier dans <code>SHA256SUMS.txt</code>.",
  "o.kicker": "Logiciel libre",
  "o.title": "Né d'une thèse, ouvert à tous.",
  "o.body": "Eloria est d'abord l'outil dont son auteur avait besoin pour écrire une thèse de doctorat. C'est maintenant un logiciel libre sous licence MIT : lisez le code, signalez un bogue, traduisez-le, écrivez une extension ou proposez une modification.",
  "o.star": "Une étoile sur GitHub",
  "o.contrib": "Comment contribuer",
  "o.s.rust": "Cœur, index et recherche",
  "o.s.tauri": "Application de bureau native et légère",
  "o.s.svelte": "Interface",
  "o.s.cm": "Éditeur et aperçu en direct",
  "o.s.sqlite": "Recherche plein texte",
  "o.s.more": "PDF, formules, diagrammes",
  "foot.made": "© 2026 Amédée DERA · licence MIT · Vos notes restent sur votre ordinateur.",
  "foot.releases": "Versions",
  "foot.privacy": "Confidentialité et sécurité",
  "foot.issues": "Signaler un bogue",
  // Built by the script
  "cta.for": "Télécharger pour {os}",
  "cta.other": "Autres systèmes et versions",
  "version": "Version {v}",
};

// Texts built by the script, in English.
const EN_EXTRA = {
  "cta.for": "Download for {os}",
  "cta.other": "Other systems and versions",
  "version": "Version {v}",
};

const EN = {};          // original English texts, read from the page
let lang = "en";

// Texts built by the script (not read from the page).
function t(key, vars = {}) {
  let s = (lang === "fr" ? FR : EN_EXTRA)[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}

function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-i18n], [data-i18n-html]")) {
    const key = el.dataset.i18n ?? el.dataset.i18nHtml;
    if (!(key in EN)) EN[key] = el.innerHTML;
    el.innerHTML = lang === "fr" && FR[key] ? FR[key] : EN[key];
  }
  document.getElementById("lang").textContent = lang === "fr" ? "EN" : "FR";
  renderDetected();
  renderVersion();
  try { localStorage.setItem("eloria-lang", lang); } catch {}
}

document.getElementById("lang").addEventListener("click", () => applyLang(lang === "fr" ? "en" : "fr"));

/* ---------- System detection ---------- */

const LABELS = {
  "win-x64": "Windows (x64)",
  "win-arm64": "Windows (ARM64)",
  "mac-arm64": "macOS (Apple Silicon)",
  "mac-x64": "macOS (Intel)",
  "linux-appimage": "Linux",
};

let detected = null;    // one of the LABELS keys, or null on phones and unknown systems

async function detect() {
  const ua = navigator.userAgent;
  const uad = navigator.userAgentData;
  let arch = "";
  if (uad?.getHighEntropyValues) {
    try { arch = (await uad.getHighEntropyValues(["architecture"])).architecture || ""; } catch {}
  }
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return null;
  if (/Windows/i.test(ua)) return arch === "arm" || /ARM64|aarch64/i.test(ua) ? "win-arm64" : "win-x64";
  if (/Macintosh|Mac OS X/i.test(ua)) {
    if (arch === "arm") return "mac-arm64";
    if (arch === "x86") return "mac-x64";
    // Safari and Firefox do not expose the architecture: the GPU name tells Apple Silicon apart.
    try {
      const gl = document.createElement("canvas").getContext("webgl");
      const ext = gl?.getExtension("WEBGL_debug_renderer_info");
      const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "";
      if (/Apple M\d|Apple GPU/i.test(gpu)) return "mac-arm64";
      if (/Intel|AMD|Radeon/i.test(gpu)) return "mac-x64";
    } catch {}
    return "mac-arm64";   // every Mac sold since 2021
  }
  if (/Linux|X11/i.test(ua)) return "linux-appimage";
  return null;
}

function renderDetected() {
  const label = document.getElementById("cta-label");
  const note = document.getElementById("cta-note");
  if (!detected) return;
  label.textContent = t("cta.for", { os: LABELS[detected] });
  note.innerHTML = `<a href="#download">${t("cta.other")}</a>`;
}

/* ---------- Latest release ---------- */

// File names produced by the release workflow (Tauri bundler).
const PATTERNS = {
  "win-x64": /_x64-setup\.exe$/i,
  "win-x64-msi": /_x64_.*\.msi$/i,
  "win-arm64": /_arm64-setup\.exe$/i,
  "mac-arm64": /_aarch64\.dmg$/i,
  "mac-x64": /_x64\.dmg$/i,
  "linux-appimage": /_amd64\.AppImage$/i,
  "linux-deb": /_amd64\.deb$/i,
  "linux-rpm": /\.x86_64\.rpm$/i,
};
const urls = {};
let version = "";

function renderVersion() {
  if (version) document.getElementById("release-version").textContent = `· ${t("version", { v: version })}`;
}

async function loadRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const rel = await res.json();
    for (const [key, re] of Object.entries(PATTERNS)) {
      const asset = rel.assets?.find((a) => re.test(a.name));
      if (asset) urls[key] = asset.browser_download_url;
    }
    for (const a of document.querySelectorAll("[data-asset]")) {
      if (urls[a.dataset.asset]) a.href = urls[a.dataset.asset];
    }
    version = (rel.tag_name || "").replace(/^v/, "");
    renderVersion();
    if (detected && urls[detected]) document.getElementById("cta-primary").href = urls[detected];
  } catch {
    // Offline or rate-limited: the buttons keep pointing at the releases page.
  }
}

/* ---------- Start ---------- */

let saved = null;
try { saved = localStorage.getItem("eloria-lang"); } catch {}
applyLang(saved || (/^fr\b/i.test(navigator.language) ? "fr" : "en"));

detect().then((d) => {
  detected = d;
  renderDetected();
  if (d) {
    document.querySelector(`.dl[data-os="${d.split("-")[0]}"]`)?.classList.add("is-current");
    document.querySelector(`.dl-btn[data-asset="${d}"]`)?.classList.add("is-recommended");
  }
  return loadRelease();
});
