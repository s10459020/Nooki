# Nooki R7 static design site

Node.js built-in modules only. `node site/build.mjs --check` compares the seven committed root outputs; `node site/build.mjs --output NEW_DIR` creates an isolated snapshot. Maintain templates, ordered named component fragments, approved public projections and pinned raw contracts; never edit generated root files directly. Candidate status is retained; private design originals remain authoritative. Contract digests are pinned. Do not publish source folder on gh-pages. B1/B2 publication blocks are concise manually reviewed projections; no automatic adoption or publication. Original prototypes and anchors are retained, except the nonpublic embedded-contract data element replaced by direct JSON downloads. Browser and actual deployment evidence is separate from source checks.


## HGR-01 review snapshot
The existing four R7 domain pages remain. The home template adds a separate HGR-01 entry. `hgr-01/index.html` and `catalog.json` are maintained source, with 17 byte-pinned originals in `hgr-01/documents/`. The build verifies all 17 SHA-256 values and includes this explicitly scoped review directory in an isolated output snapshot. All are working drafts; do not publish personal workspaces or credentials. Public deployment and live-browser checks are separate evidence. Preserve `.nojekyll` in the published branch so raw artifacts are not transformed.


## Shared navigation and HGR-01 reader
All five top-level tags use the same shared `navigation.css` component. HGR-01 renders the R8 Markdown originals with a Markdown parser, sanitizes generated HTML, renders Graphviz DOT blocks in the browser, and serves the 14 referenced SVG originals from the pinned snapshot. DOMPurify is locally vendored. The original files remain available as direct sources. The reader is a presentation layer, not a new authority or adoption decision.
