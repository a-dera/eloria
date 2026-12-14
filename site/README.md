# Eloria website

Static landing page (HTML, CSS, a little JavaScript, no build step). Fonts and screenshots are
self-hosted, so the page makes no third-party request except one call to the GitHub API, which
turns the download buttons into direct links to the files of the latest release. Without it,
the buttons open the releases page.

- `index.html`: content, in English. French texts are in `main.js` (`FR`); the page follows the
  browser language and the FR/EN button.
- `main.js`: language switch, detection of the visitor's system (Windows x64/ARM64, macOS Apple
  Silicon/Intel, Linux), latest release lookup. File name patterns are in `PATTERNS`.
- `img/`: screenshots from `docs/` converted to WebP, logo, icons.

Preview locally: `python -m http.server 4188 --directory site`, then open http://localhost:4188
(fonts do not load from `file://`).

## Deploy

Any static host works; publish the `site/` folder as is.

- **Cloudflare Pages** (free, does not use GitHub Actions minutes): connect the repository,
  framework preset *None*, build command empty, output directory `site`. Add the custom domain
  in *Custom domains*.
- **GitHub Pages**: *Settings › Pages*, deploy from the `main` branch is limited to `/` or
  `/docs`, so use a Pages workflow that uploads `site/`.
- **Netlify / Vercel**: publish directory `site`, no build command.
