# Reusable Project Workspace (`project-template/`)

The [`project-template/`](../../project-template/README.md) directory gives teams and beginners a consistent home for project-specific artefacts—separate from Vibe Design's reusable skills, agents, and starter kits.

## Architecture Check
- **Zero empty folders:** Every folder (`01-discovery/` through `12-documentation/`) contains a practical template README mapped to exact `skills/index.json` IDs (`vd-01`–`vd-22`) and `agents/orchestration.md` roles.
- **Light vs Standard Track:** Light Track users only need `PROJECT-BRIEF.md`, `PROJECT-STATUS.md`, `01-discovery/`, `07-visual-design/`, `09-development/`, and `10-quality-assurance/`.

---

## Practical Validation Against Existing Examples (`[VERIFIED]` Codebases)

We validated `project-template/` and `workflows/` against all three existing working applications:

| Example | Workflow Used | Workspace Artefact Mapping | Observed Result |
| --- | --- | --- | --- |
| **PulseMetrics** (`examples/saas-dashboard/`) | `workflows/saas-dashboard.md` (Standard Track) | `01-discovery/` (KPIs & funnel health), `04-information-architecture/` (Sidebar + mobile drawer), `07-visual-design/` (`tabular-nums`, slate/indigo), `09-development/` (Vite+React+TS), `10-quality-assurance/` (Chrome `375/768/1440`, `QA-03` Refresh `aria-label` fix) | `[VERIFIED]` — Every stage maps cleanly; mobile table horizontal scroll & drawer focus trap verified in Chrome. |
| **Kanso Studio** (`examples/ecommerce/`) | `workflows/ecommerce.md` (Standard Track) | `01-discovery/` (Desk essentials), `05-user-flows/` (Filter -> Add -> Cart Drawer -> Checkout), `07-visual-design/` (Stone/terracotta, `aspect-[4/3]`), `09-development/` (Vite+React+TS), `10-quality-assurance/` (Chrome Lighthouse 100, focus-trapped Cart Drawer) | `[VERIFIED]` — Cart calculations, empty/error/success states, and drawer focus trap verified in Chrome. |
| **Roamly** (`examples/mobile-app/`) | `workflows/mobile-app.md` (Standard Track) | `01-discovery/` (Kyoto trip expenses), `04-information-architecture/` (3 bottom tabs), `06-wireframes/` (`375×812` thumb-zone), `09-development/` (Vite+React+TS), `10-quality-assurance/` (Chrome `375×812`, `A11Y-02` error linking), `11-figma-handoff/` (Live Figma import + `FIG-02` bottom nav limitation) | `[VERIFIED]` — Full 9-stage E2E workflow validated against real code, live Chrome, and live Figma import. |
