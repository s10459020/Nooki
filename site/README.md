# Nooki static design and engineering review site

Node.js built-in modules only. `node site/build.mjs --check` compares the seven committed root outputs; `node site/build.mjs --output NEW_DIR` creates an isolated snapshot. Maintain templates, ordered named component fragments, approved public projections and pinned raw contracts; never edit generated root files directly. Candidate status is retained; private design originals remain authoritative. Contract digests are pinned. Do not publish source folder on gh-pages. B1/B2 publication blocks are concise manually reviewed projections; no automatic adoption or publication. Original prototypes and anchors are retained, except the nonpublic embedded-contract data element replaced by direct JSON downloads. Browser and actual deployment evidence is separate from source checks.


## HGR-01 review snapshot
The four domain pages are public reading projections; HGR-01 is the separate software-engineering review entry. `catalog.json` publishes 15 byte-pinned engineering documents and 14 referenced diagrams. Preparation notes and document-set administration files remain in the source repository but are excluded from the published review reader. The build verifies every published original by byte length and SHA-256. Do not publish personal workspaces, private discussion records, management notes or credentials. Public deployment and live-browser checks are separate evidence. Preserve `.nojekyll` in the published branch so raw artifacts are not transformed.


## Shared navigation and HGR-01 reader
All five top-level tags use the same shared `navigation.css` component. HGR-01 renders the selected engineering originals with a Markdown parser, sanitizes generated HTML, renders Graphviz DOT blocks in the browser, and serves the 14 referenced SVG originals from the pinned snapshot. DOMPurify is locally vendored. The original files remain available as direct sources. The reader is a presentation layer, not a new authority or adoption decision.
