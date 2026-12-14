# Eloria website

Static site, no framework. `page.html` holds both languages; `npm run site` writes the pages that
are published:

- `index.html`: English, also the default page (`x-default`). A French-speaking visitor is sent to
  `fr/` unless they chose English with the language link.
- `fr/index.html`: French.
- `sitemap.xml`, `robots.txt`.

Each page has its own title, description, canonical URL, hreflang links, Open Graph and Twitter
cards (`img/og.jpg`, 1200x630) and schema.org data (`SoftwareApplication`). The site URL is
`SITE_URL` in `scripts/build-site.mjs`: change it there when the site gets its own domain.

`main.js` detects the visitor's system and points the download links at the files of the latest
GitHub release (file name patterns in `PATTERNS`). Without it, the links open the releases page.

Type: Newsreader and Schibsted Grotesk, both under the SIL Open Font License (`fonts/OFL-*.txt`).

Preview: `npm run site`, then `python -m http.server 4188 --directory site` and open
http://localhost:4188 (fonts do not load from `file://`).

## Publish

The site is served by GitHub Pages from the `gh-pages` branch, which holds the generated files
only (everything in `site/` except `page.html` and this README, plus an empty `.nojekyll`).
