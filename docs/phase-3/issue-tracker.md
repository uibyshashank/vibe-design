# Phase 3 — Issue Tracker

## Resolved Issues (`[VERIFIED]`)

| ID | Severity | Description | Resolution | Status |
| --- | --- | --- | --- | --- |
| `A11Y-01` | `P1` | Modal/drawer close did not restore focus to trigger button in React/Next/Examples. | Captured `document.activeElement` and restored focus on close. | `[VERIFIED]` |
| `A11Y-02` | `P1` | `examples/mobile-app` Add-Expense inputs lacked `aria-invalid` / `aria-describedby`. | Added `aria-invalid` and `aria-describedby="exp-form-error"`. | `[VERIFIED]` |
| `A11Y-03` | `P2` | Dependency-free modals/drawers lacked `Tab`/`Shift+Tab` focus trapping. | Added zero-dependency focus trap, scroll lock, backdrop close across all 6 apps. | `[VERIFIED]` |
| `A11Y-04` | `P3` | `examples/mobile-app` Add-Expense modal did not focus first input on open. | Added `labelInputRef.current?.focus()` on open. | `[VERIFIED]` |
| `QA-01` | `P1` | Live Chrome DevTools QA across all 6 apps (`375`, `768`, `1440`). | Executed live in Chrome; all 6 apps verified. | `[VERIFIED]` |
| `QA-02` | `P2` | `4101` (Vanilla) `.nav-bar` overrode `.container` horizontal padding at `375px`. | Changed `.nav-bar` to `padding-top`/`padding-bottom` only; re-verified in Chrome. | `[VERIFIED]` |
| `QA-03` | `P1` | `4104` (PulseMetrics) Refresh button had no accessible name on `375px` mobile. | Added `aria-label="Refresh metrics"`; re-verified in Chrome accessibility tree. | `[VERIFIED]` |
| `QA-04` | `P3` | All 6 apps logged `GET /favicon.ico 404` in Chrome console. | Added inline SVG data-URI favicons + meta descriptions; 0 console errors verified. | `[VERIFIED]` |
| `VIS-01` | `P3` | `examples/mobile-app/src/index.css` lacked CSS custom properties. | Added `--app-canvas`, `--app-surface`, `--app-accent`. | `[VERIFIED]` |
| `DOC-01` | `P2` | `getting-started/first-project.md` assumed double-clicking opens Chrome. | Clarified "Right-click `index.html` -> Open With -> Google Chrome". | `[VERIFIED]` |
| `DOC-02` | `P3` | `skills/component-design/component-architecture.md` lacked Component Contract checklist. | Added Component Contract checklist. | `[VERIFIED]` |
| `CI-01` | `P2` | `.github/workflows/repository-validation.yml` skipped `examples/` builds. | Added `tsc --noEmit` & `npm run build` for all 3 examples. | `[VERIFIED]` |
| `FIG-01` | `P2` | Live Chrome-to-Figma import & layer inspection (`Phase E`). | User imported Roamly into Figma; inspected Auto Layout, editable text, and SVG vectors in Chrome. | `[VERIFIED]` |
| `VIS-02` | `P3` | `starter-kits/vanilla-html-css/index.html` contained inline `style="..."` attributes. | Moved 4 inline style blocks into semantic classes (`.lead-text`, `.muted-text`, `.state-actions`, `.modal-actions`) in `styles.css` during Milestone 4.5. | `[VERIFIED]` |

## Unresolved Issues (Accepted / Known Limitations)

| ID | Severity | Description | Notes |
| --- | --- | --- | --- |
| `FIG-02` | `P2` | Roamly's `position: fixed` bottom nav bar was omitted during Chrome-to-Figma import (`448×876` frame). | Documented limitation in `chrome-to-figma-validation.md`; requires manual reconstruction in Figma. |

## Blocked Issues (External Environment Required)

| ID | Severity | Description | Unblock Requirement |
| --- | --- | --- | --- |
| `FIG-03` | `P3` | Reading extension name/version via `chrome://extensions/` or `options.html` in DevTools MCP. | Requires launching MCP with `--categoryExtensions` (non-blocking for workflow validation). |
