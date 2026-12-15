# Changelog

All notable changes to Eloria are listed here. The format follows [Keep a Changelog](https://keepachangelog.com), and the project uses [Semantic Versioning](https://semver.org). Each section is copied into the release notes.

## 0.3.2 · 2026-12-15

### Distribution
- Linux x64 installers: AppImage (any distribution), .deb (Debian, Ubuntu) and .rpm (Fedora, openSUSE).
- From this version on, Eloria updates itself. Versions 0.3.1 and earlier have no updater: install 0.3.2 once by hand, over the existing version (notes and settings are kept).

### Added
- Automatic updates: at startup Eloria checks the latest GitHub release (one request, no vault data; can be turned off in Settings › About), then downloads the update, checks its signature, installs it and restarts. Also available by hand in Settings › About.
- File tree: full keyboard navigation (arrows, Home and End, F2 to rename, Delete, menu key).

### Changed
- The Windows installer follows the Windows display language instead of asking for one, so updates install without any question.
- Windows, menus and confirmations take the keyboard focus and give it back when they close; Enter confirms.
- Theme colours: faint text, danger and success colours reach a readable contrast in every gallery theme; text on the accent colour stays readable in dark themes.
- LaTeX: on a narrow window the toolbar moves its secondary commands into a "…" menu, so "Compile" stays visible; the PDF pane no longer goes past the window.
- Graph: folder legend, theme colours, labels without overlap, notes and tags counted apart.
- Settings › About shows the author as Amédée DERA.

### Fixed
- Index: creating or deleting a note inside a folder no longer drops the other notes of that folder from the index until the next start.
- Search: excerpts without Markdown markup or Zotero markers; a PDF found twice no longer breaks the results.
- Zotero: the library mirror refills by itself on a new or rebuilt index.
- Editor: citation colour in light themes, nested lists, code blocks, footnotes, tables, autocomplete order, text column centred in wide panes and focus mode.
- Argument map: the claim typed at creation is kept; continuous text skips empty points; generated outlines read correctly.
- Thesis: a new chapter takes the first free identifier and goes into the thesis folder.
- Library and PDF reader: current page, zoom, long titles, empty states.
- Methods: a literature "survey" is no longer counted as a questionnaire.
- Many smaller layout fixes at 900 to 1366 pixels wide, in French and English.

## 0.3.1 · 2026-12-14

### Distribution
- Windows x64 installers, in addition to Windows ARM64 (release 0.3.0 only had Windows ARM64). Linux installers arrived with 0.3.2.
- macOS builds are prepared ad-hoc signed, so macOS will show the usual "unidentified developer" prompt instead of reporting the app as damaged.
- Project website: https://a-dera.github.io/eloria/

### Fixed
- MCP server: search snippets mark matched terms in Markdown bold instead of raw control characters.

## 0.3.0 · 2026-11-09

First public release.

### Write
- Markdown with live preview, cell-by-cell table editing, `![[Note]]` embeds, KaTeX math, Mermaid diagrams.
- LaTeX editor: local compilation (Tectonic, latexmk, pdflatex), PDF side by side, two-way SyncTeX, tools for formulas, tables, TikZ and cross-references; thesis assembly.
- Thesis workspace, outline generator, argument builder, academic style check, similarity check, pre-submission checklist.

### Read
- Read-only mirror of the Zotero library, import into notes without duplicates, sources and reading notes.
- Add references by DOI, title, PDF or BibTeX, with abstract and keywords; built-in PDF reader with annotations and figure capture.
- Research matrix, literature review, source reliability signals, citation network and tracking, similar articles.

### Connect
- Graph, concepts and knowledge cards, topics, entities, taxonomy, methodologies, knowledge map, research statistics.

### Optional AI
- Ask Eloria (questions, synthesis, contradictions, debate, gaps), AI-drafted reading notes, summaries, writing and scientific-writing assistants. Every cited reference exists in the vault or library.

### Make it yours
- 14 themes plus custom CSS themes, custom shortcuts, typed properties, saved views, custom commands, JavaScript extensions with a developer console, MCP server, local capture API.
- English and French interface, built-in help (`F1`).

### Distribution
- Installers for Windows (x64, ARM64), macOS (Apple Silicon, Intel) and Linux (deb, rpm, AppImage). On Windows, per-user install with the MCP server included; uninstalling keeps settings and vaults.
