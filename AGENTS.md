# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **static website** (Plus Max Duty Free corporate site) — plain
`index.html`, `css/styles.css`, `js/main.js`, and SVG assets. There is **no build
step, no package manager, no dependency install, and no test/lint suite**.

- **Run (dev):** serve the repo root with `python3 -m http.server 8080`, then open
  `http://localhost:8080/`. `python3` is the only runtime requirement and is
  preinstalled.
- **Build:** none. Do not look for a bundler or `package.json`.
- **Test/Lint:** none configured. Verify changes by loading the page in a browser
  (the contact form submit shows an inline success banner via `js/main.js`; no
  backend is involved — submission is handled client-side only).
- Fonts are loaded from Google Fonts over the network; if egress is blocked the
  page still renders with fallback fonts.
