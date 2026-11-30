# Behaviour Button Project

A buildless, responsive case study in the NICA portfolio style. Open `index.html` through a local web server. All files required by the page are in this folder; no npm install, build command, backend or account is required.

## Local preview

Serve this folder, for example with `python -m http.server 8767 --bind 127.0.0.1`, then open `http://127.0.0.1:8767/`.

## GitHub Pages

Upload the contents of this folder to the root of the repository used for the website, including `.nojekyll`. In the repository Settings → Pages, select the branch and root directory containing `index.html`. Relative paths support both a user site and a project site under `/repository-name/`.

The case study lives in `index.html`. The old `development.html` and `model-timeline.html` URLs forward to its sections. The participant report loads inline from `report.html`, which is also available directly. Keep the `assets` directory beside these files. The original local source files and internal project records are not part of the website.

## Google Sites

On Google Sites, add a **Full page embed** and enter the published GitHub Pages URL. Publish the Google Site, then check the live desktop and mobile page. The navigation links jump to sections within the embed.

The local report loads only after the visitor selects “Try the report”. The iframe uses `./report.html?embedded=1`; “Open full report” opens the same report in a separate tab. The player announces readiness only after the report runtime sends its ready signal. Reload and the direct report link remain available if the embedded player cannot start.

## Standalone participant report

`report.html` is a standalone HTML5 recreation based on the supplied local Figma export. Its report content and interaction data are bundled with the website, so viewing it requires no Figma account or connection to Figma.

Keep `assets/report` with `report.html` when copying the report. The report uses classic scripts and local scene data rather than ES modules or fetched JSON, allowing direct `file:` opening as well as HTTP preview and GitHub Pages hosting. Keep all local images, fonts and other report assets together. The wider showcase should still be previewed over HTTP because its model pages use modules and fetch model or timeline files.

The 12 report pages and one brief ranking reveal were recovered directly from `Hub02-TN.fig`. The visuals use native vector paths and the original glyph outlines, plus 21 original chart images; they are not page screenshots. Nine source emojis use the viewer's system emoji font. The report has no remote scripts, font downloads, Figma connection, or analytics service. `assets/report/source-manifest.json` records the source hash, recovered pages and original image hashes. The `.fig` itself is preserved in the workspace and is not distributed with the website.

The original navigation, timed pages, progress bars and five-bar ranking reveal are preserved. Week 1–3 keep their native vertical scroll range and fixed arrow buttons. Pause/Play, keyboard arrows, Home/Restart and a larger view are added around the original canvas. Reduced-motion viewers start paused. Hidden browser tabs suspend the timers. The original 4-second grey hover variant is used for navigation buttons; the main page transitions use the authored slide direction, duration and easing. Smart Animate between different page compositions uses a dissolve, while the ranking's bar growth is reproduced directly. The meal-box page's omitted source duration/easing use the local default of 0.3 seconds/ease-in-out.

This is the supplied example report, with its original text and metrics. Its pre-existing “32 times” snacking headline and “23” ranking bar differ, and its contextual statistics contain draft reference copy. They have been preserved for source fidelity, not recomputed or independently validated. There is no underlying event dataset bundled with the player.

Browser checks cover every page, source arrows and Restart, timed advancement and pause, mobile layouts at 375 pixels, weekly scrolling and the main page's ready/reload handshake. Direct `file:` browsing could not be exercised because the testing browser permits HTTP(S) URLs only; the classic-script/relative-asset setup was checked statically. Use the HTTP preview above for the verified route.

The embedded report sends `{ type: 'bbp-report-ready', screenCount: 12 }` to the parent after its runtime is ready. The loader checks the current iframe as sender and checks matching origins on HTTP(S). For direct `file:` opening, it accepts the current iframe's readiness message without assuming file URLs share an origin.

Archival reference: [the original shared Figma prototype](https://www.figma.com/proto/FdPWhX817xo9KSate4ngCC/Hub02-TN?node-id=1-2303&starting-point-node-id=1%3A2303&scaling=scale-down&content-scaling=fixed). This link records the source reference; the live website uses the local report.

## Editing

- `index.html`: overview, participant report, interactive Design 7 enclosure and all 14 development chapters.
- `assets/showcase.css` and `assets/showcase-navigation.js`: single-page layout, styling and section navigation.
- `assets/site.css` and `assets/development.css`: shared widgets and development chapter styles.
- `assets/history`: 34 supplied development photographs and two MP4 clips with posters. The clips play as muted inline loops when visible.
- `assets/history-video.js`: loop playback, pause controls and reduced-motion handling.
- `assets/site.js`: 3D model controls.
- `report.html`: standalone participant report, also used by the main-page player.
- `assets/report-player.js`: on-demand local report loader and readiness handling.
- `assets/report/report.css`: report layout, visual styling and transitions.
- `assets/report/report-runtime.js`: report navigation and animation runtime.
- `assets/report/report-scenes.js`: locally bundled scene and interaction data from the supplied Figma export.
- `assets/report`: report-specific vector scene data and original chart images, kept beside the runtime files.
- `assets/design-7.glb`: the Design 7 enclosure model with a matte charcoal material.
- `assets/model-poster.webp`: the matching static model preview.

The 3D model shows the final Design 7 enclosure. Designs 1–6 are documented in the development chapters, and old model links lead to those chapters. The assembled kit is shown in the photographs. Product photos, report cover and development imagery were derived from supplied project assets. `model-viewer.min.js` is the bundled Google model-viewer 4.4.0 runtime; its license is included alongside it.
