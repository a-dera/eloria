// Builds the website from site/page.html (both languages in one source):
//   site/index.html     English, x-default (sends French-speaking visitors to fr/)
//   site/fr/index.html  French
//   site/sitemap.xml, site/robots.txt
// Usage: npm run site. Change SITE_URL when the site moves to its own domain.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://a-dera.github.io/eloria/";
const REPO = "https://github.com/a-dera/eloria";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dir = path.join(root, "site");
const source = fs
  .readFileSync(path.join(dir, "page.html"), "utf8")
  .replace(/\r\n/g, "\n")
  .replace(/^<!-- Source[\s\S]*?-->\n/m, "");

const META = {
  en: {
    url: SITE_URL,
    locale: "en_US",
    title: "Eloria · Research notes and thesis writing with Zotero",
    description:
      "Free, open-source desktop app for researchers: reading notes linked to Zotero, Markdown notes, LaTeX thesis writing, and an optional AI that never invents a reference.",
    keywords: "Zotero, reading notes, research notes, thesis writing, PhD, Markdown, LaTeX, literature review, Obsidian alternative, open source",
    ogDescription: "From the paper you read to the chapter you write. A free, open-source research workspace built on Zotero, for Windows, macOS and Linux.",
    imageAlt: "The Eloria editor with a thesis chapter, citations and backlinks",
  },
  fr: {
    url: SITE_URL + "fr/",
    locale: "fr_FR",
    title: "Eloria · Notes de recherche et rédaction de thèse avec Zotero",
    description:
      "Application de bureau libre et gratuite pour chercheurs : fiches de lecture reliées à Zotero, notes Markdown, rédaction de thèse en LaTeX, et une IA qui n'invente jamais de référence.",
    keywords: "Zotero, fiches de lecture, notes de recherche, rédaction de thèse, doctorat, Markdown, LaTeX, revue de littérature, alternative à Obsidian, logiciel libre",
    ogDescription: "De l'article que vous lisez au chapitre que vous écrivez. Un espace de recherche libre et gratuit construit autour de Zotero, pour Windows, macOS et Linux.",
    imageAlt: "L'éditeur d'Eloria avec un chapitre de thèse, des citations et des rétroliens",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function head(lang) {
  const m = META[lang];
  const pre = lang === "fr" ? "../" : "";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Eloria",
        url: m.url,
        description: m.description,
        applicationCategory: "EducationalApplication",
        applicationSubCategory: lang === "fr" ? "Notes de recherche" : "Research notes",
        operatingSystem: "Windows 10, Windows 11, macOS 10.15+, Linux",
        inLanguage: ["en", "fr"],
        isAccessibleForFree: true,
        license: "https://opensource.org/licenses/MIT",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        downloadUrl: `${REPO}/releases/latest`,
        screenshot: `${SITE_URL}img/editor.webp`,
        image: `${SITE_URL}img/og.jpg`,
        author: { "@type": "Person", name: "Amédée DERA", url: "https://github.com/a-dera" },
        sameAs: [REPO],
      },
      {
        "@type": "WebSite",
        name: "Eloria",
        url: SITE_URL,
        inLanguage: lang,
      },
    ],
  };
  return `  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${lang === "en" ? `  <script>
    // French-speaking visitors go to the French page, unless they chose English.
    (function () {
      var p = null;
      try { p = localStorage.getItem("eloria-lang"); } catch (e) {}
      if (p === "en" || /[?&]lang=en/.test(location.search)) return;
      var fr = p === "fr";
      if (!p) {
        var l = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
        for (var i = 0; i < l.length; i++) {
          var c = String(l[i]).slice(0, 2).toLowerCase();
          if (c === "fr") { fr = true; break; }
          if (c === "en") break;
        }
      }
      if (fr) location.replace("fr/" + location.hash);
    })();
  </script>
` : ""}  <title>${esc(m.title)}</title>
  <meta name="description" content="${esc(m.description)}">
  <meta name="keywords" content="${esc(m.keywords)}">
  <meta name="author" content="Amédée DERA">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#fbfbfa">
  <link rel="canonical" href="${m.url}">
  <link rel="alternate" hreflang="en" href="${META.en.url}">
  <link rel="alternate" hreflang="fr" href="${META.fr.url}">
  <link rel="alternate" hreflang="x-default" href="${META.en.url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Eloria">
  <meta property="og:url" content="${m.url}">
  <meta property="og:title" content="${esc(m.title)}">
  <meta property="og:description" content="${esc(m.ogDescription)}">
  <meta property="og:locale" content="${m.locale}">
  <meta property="og:locale:alternate" content="${lang === "fr" ? META.en.locale : META.fr.locale}">
  <meta property="og:image" content="${SITE_URL}img/og.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(m.imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(m.title)}">
  <meta name="twitter:description" content="${esc(m.ogDescription)}">
  <meta name="twitter:image" content="${SITE_URL}img/og.jpg">
  <link rel="icon" type="image/svg+xml" href="${pre}img/logo.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="${pre}img/favicon-32.png">
  <link rel="apple-touch-icon" href="${pre}img/apple-touch-icon.png">
  <link rel="preload" href="${pre}fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${pre}fonts/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${pre}style.css">
  <script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

function page(lang) {
  const other = lang === "en" ? "fr" : "en";
  // Drop the other language. No element carrying lang="xx" contains another element with the
  // same tag name, so the first closing tag is the right one.
  let html = source.replace(new RegExp(`<(\\w+)\\b[^>]*\\slang="${other}"[^>]*>[\\s\\S]*?</\\1>`, "g"), "");
  html = html.replace(new RegExp(`\\s+lang="${lang}"`, "g"), "");
  // Image descriptions.
  html = html.replace(/alt="" data-alt-en="([^"]*)" data-alt-fr="([^"]*)"/g, (_, en, fr) => `alt="${lang === "fr" ? fr : en}"`);
  html = html
    .replace("<!--HEAD-->", head(lang))
    .replaceAll("{{lang}}", lang)
    .replaceAll("{{other}}", lang === "en" ? "fr/" : "../?lang=en")
    .replaceAll("{{otherLang}}", other);
  if (lang === "fr") html = html.replace(/(src|href)="(img\/|fonts\/|style\.css|main\.js)/g, '$1="../$2');
  // Tidy the blank lines left by removed elements.
  return html.replace(/\n[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
}

for (const lang of ["en", "fr"]) {
  const html = page(lang);
  if (/\slang="(en|fr)"[^>]*>/.test(html.replace(/<html lang="\w+">/, "").replace(/class="lang"[^>]*>/, "")))
    throw new Error(`${lang}: an element of the other language is left`);
  const out = lang === "en" ? path.join(dir, "index.html") : path.join(dir, "fr", "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`${path.relative(root, out)}  ${html.length} bytes`);
}

const today = new Date().toLocaleDateString("sv-SE");
const alt = `\n    <xhtml:link rel="alternate" hreflang="en" href="${META.en.url}"/>\n    <xhtml:link rel="alternate" hreflang="fr" href="${META.fr.url}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${META.en.url}"/>`;
fs.writeFileSync(
  path.join(dir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${META.en.url}</loc>
    <lastmod>${today}</lastmod>${alt}
  </url>
  <url>
    <loc>${META.fr.url}</loc>
    <lastmod>${today}</lastmod>${alt}
  </url>
</urlset>
`,
);
fs.writeFileSync(path.join(dir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
console.log("site/sitemap.xml, site/robots.txt");
