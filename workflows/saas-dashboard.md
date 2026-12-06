# Workflow 1: SaaS Dashboards

**Reference Example:** [`examples/saas-dashboard/`](../examples/saas-dashboard/README.md) (*PulseMetrics*)

## 1. Project Suitability
Data-dense web applications, analytics tools, admin consoles, and multi-view B2B workspaces.

## 2. Initial Information Required
- Primary user role(s) and key decisions they make on the dashboard.
- Core metrics (KPIs), table columns, filters, and drill-down actions.

## 3. Discovery & Research Requirements
- Mandatory `vd-01` (Discovery) + `vd-02` / `vd-03` (Research 3+ SaaS tools to avoid cluttered dashboards).

## 4. Recommended Skills (`skills/index.json`)
`vd-01` -> `vd-02`, `vd-03` -> `vd-04`, `vd-05` -> `vd-06` -> `vd-07`, `vd-08`, `vd-09`, `vd-10` -> `vd-11`, `vd-12` -> `vd-13`, `vd-14`, `vd-15` -> `vd-18` -> `vd-19`, `vd-21` -> `vd-20` -> `vd-22`.

## 5. Recommended Agents
`Project Manager` (coordinator), `Design Researcher`, `UX Designer`, `UI Designer`, `Design System Architect`, `Frontend Engineer`, `Accessibility Reviewer`, `Browser QA Engineer`, `Design Critic`.

## 6. UX & Design Deliverables
- IA map (sidebar sections `<= 7` + mobile drawer), `tabular-nums` KPI & table tokens, Loading/Empty/Error/Success states, and detail modal Component Contract.

## 7. Development Approach
- Primary starter: `starter-kits/react-typescript/` or `starter-kits/nextjs/`.
- Use semantic `<table>` inside `overflow-x-auto`, sticky/collapsible mobile drawer, and explicit `aria-label` on icon-only buttons (`QA-03`).

## 8. QA & Figma Handoff Requirements
- Test `375×812` (mobile drawer + table scroll), `768×1024`, `1440×900` in Chrome.
- Verify modal/drawer `Tab`/`Shift+Tab` focus trap and `Escape` return, plus zero console errors.
- Capture desktop (`1440px`) + mobile (`375px`) into Figma; promote table rows, badges, and KPI cards to Figma Components.

## 9. Completion Criteria
- [ ] All filters, search, empty state, error recovery, and inspect modal work in Chrome.
- [ ] `tsc --noEmit`, `npm run build`, `npm audit` (0 vulns), and Lighthouse Accessibility 100 pass.

## 10. Light vs Standard Track Variations
- **Light Track:** Single-view metrics summary without sidebar/auth; skip `vd-03` and `vd-12`.
- **Standard Track:** Full 15-stage pipeline with `vd-11`/`vd-12` Component Contracts.
