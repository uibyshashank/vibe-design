# Case Study: PulseMetrics (SaaS Analytics Dashboard)

## 1. Product Overview
**PulseMetrics** (`examples/saas-dashboard/`) is a B2B product-funnel analytics dashboard demonstrating how Vibe Design handles data-dense interfaces, responsive navigation drawers, and complete UI states.

## 2. Original Problem
Many AI-generated SaaS dashboards suffer from decorative neon gradients, illegible low-contrast text, unaligned numbers, and broken mobile tables. We needed a realistic, accessible reference example built for clarity.

## 3. Target Users
- **Assumed User Segment (Not Field-Interviewed):** Product managers, design leads, and growth engineers reviewing weekly funnel health across desktop (`1440px`) and mobile (`375px`).

## 4. Product Decisions
- Prioritised 3 high-signal KPIs (`Weekly Active Users`, `Median Conversion`, `Funnels Needing Review`) above a filterable activity table rather than crowding 12 charts onto one screen (Hick's Law).
- Included interactive `Simulate Error` and `Refresh` controls so learners can test error recovery and loading feedback directly.

## 5. Research & UX Process
- Applied [`workflows/saas-dashboard.md`](../../workflows/saas-dashboard.md): `vd-01` -> `vd-04`, `vd-05` -> `vd-07`–`vd-10` -> `vd-18` -> `vd-19`.
- *Note:* No live external user interviews were conducted; patterns were grounded in WCAG 2.2 AA and standard B2B table conventions.

## 6. Information Architecture
- **Desktop:** Persistent left sidebar (`Overview`, `Funnels`, `Settings`) + main workspace.
- **Mobile (`< 1024px`):** Collapsible navigation drawer triggered by an accessible `Open navigation menu` button (`44×44px`).

## 7. Design Direction
- Calm slate-50 canvas (`--saas-canvas`), white card surfaces, crisp `1px` `slate-200` borders, and restrained `indigo-700` primary accent.
- Applied `font-variant-numeric: tabular-nums` so numeric columns align vertically.

## 8. Design System Decisions
- Reused CSS custom properties (`--saas-canvas`, `--saas-surface`, `--saas-accent`) in `src/index.css` paired with Tailwind utility classes and semantic status badges (`Healthy`, `Warning`, `Paused`).

## 9. Component Architecture
- Single-file React (`src/App.tsx`) containing KPI cards, filter toolbar, `overflow-x-auto` semantic `<table>`, mobile nav drawer, detail inspect modal, and `aria-live="polite"` toast.

## 10. Implementation Decisions
- Built independently on Vite + React 18 + TypeScript + Tailwind CSS + Lucide icons (`0` `npm audit` vulnerabilities).
- Added zero-dependency `Tab`/`Shift+Tab` focus trapping, `Escape` closing, and focus restoration to both the mobile drawer and the inspect modal (`A11Y-01`, `A11Y-03`).

## 11. QA Findings (`[VERIFIED]` in Live Chrome)
- **Caught & Fixed (`QA-03`):** On `375×812`, the `Refresh` button hid its text (`hidden sm:inline`), leaving an icon-only button without an accessible name. Added `aria-label="Refresh metrics"` and re-verified in Chrome.
- **Lighthouse Desktop Accessibility:** `100/100`; zero console errors after adding inline SVG favicon (`QA-04`).

## 12. Figma Workflow
- Not yet live-imported into Figma (`NOT TESTED` for PulseMetrics specifically; follows [`docs/phase-4/design-to-figma-workflow.md`](../../docs/phase-4/design-to-figma-workflow.md)).

## 13. Known Limitations
- Sample data is static in-memory (`WORKSPACES`); no live backend API.
- On `375×812`, the 6-column table requires horizontal scrolling inside `overflow-x-auto` to reach `Inspect`.

## 14. Lessons Learned
- Responsive icon-only buttons (`hidden sm:inline`) must **always** carry an `aria-label`, because desktop Lighthouse audits will not catch a missing mobile-only accessible name.
