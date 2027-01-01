# SocraMind AI

Vietnamese Socratic literature tutor. Plain HTML, CSS and ES modules, no build step.
The tutor replies are **scripted**; no Gemini or other AI API is connected.

## Run locally
ES modules and page loading need a server (double-clicking `index.html` will not work):

    python3 -m http.server 8000

## Files
| File | Responsibility |
|---|---|
| index.html | Head, background, shared header, empty `<main>` |
| pages/home.html | Landing page and footer |
| pages/dashboard.html | Student sidebar and content container (also lessons, history, progress, settings) |
| pages/workspace.html | Socratic workspace layout |
| pages/thinking-report.html, teacher-dashboard.html | Containers filled by their JS |
| css/main.css | Imports the files below in cascade order |
| css/variables.css, reset.css | Design tokens; browser normalization |
| css/layout.css | Header, navigation, shared grids, view switching |
| css/components.css | Buttons, cards, chips, bars, bubbles, list items, charts, footer |
| css/animations.css | Message entrance and reduced motion |
| css/pages/*.css | Page-only styles (report and teacher currently have none) |
| js/app.js | Loads the page partials, then initializes |
| js/router.js | Hash routing |
| js/navigation.js | Global click navigation |
| js/state.js, storage.js | Shared state and demo data; localStorage (`socramind-v2`) |
| js/utils.js | DOM helpers and escaping |
| js/data/lessons.js | Five levels and lesson scripts (edit content here) |
| js/services/ai-service.js | Scripted tutor logic |
| js/services/session-service.js | Create, resume, delete, reset sessions |
| js/components/ | navbar, sidebar, charts, particles |
| js/pages/ | home, dashboard, workspace, thinking-report, teacher-dashboard |

## Differences from the requested structure
- No `modal.js` or `notifications.js`: the site has no modals or notifications.
- No `assets/` folder: there are no local images, icons or fonts (the logo is inline SVG, fonts come from Google Fonts).
- Added `utils.js`, `data/`, `charts.js`, `particles.js`.
- Existing inline `style` attributes are kept so the design does not shift.

## Deploy to Netlify
1. Unzip, then open https://app.netlify.com/drop (or your site's **Deploys** tab to update it).
2. Drag in the `SocraMind-AI` folder, the one that contains `index.html`.
3. For Git deploys: no build command; publish directory is that folder.

Keep the same site address so visitors keep their saved sessions (localStorage is per domain).
Add new CSS to the matching file; add new page partials to `PAGES` in `js/app.js`.
