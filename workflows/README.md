# Product-Category Workflows

Vibe Design adapts its workflow to the product you are building. A simple marketing landing page should never be slowed down by enterprise discovery, while a complex SaaS dashboard must never skip IA or state planning.

## Available Workflows

| Category | Track Default | Reference Example | Guide |
| --- | --- | --- | --- |
| **1. SaaS Dashboards** | Standard Track | `examples/saas-dashboard/` (*PulseMetrics*) | [saas-dashboard.md](saas-dashboard.md) |
| **2. Ecommerce Websites** | Standard Track | `examples/ecommerce/` (*Kanso Studio*) | [ecommerce.md](ecommerce.md) |
| **3. Mobile Applications** | Standard Track | `examples/mobile-app/` (*Roamly*) | [mobile-app.md](mobile-app.md) |
| **4. Marketing Websites** | Light Track | Structural walkthrough in Phase 4 docs | [marketing-website.md](marketing-website.md) |
| **5. Internal Business Tools** | Standard Track (lean UI) | Structural walkthrough in Phase 4 docs | [internal-tool.md](internal-tool.md) |

---

## Adaptive Workflow Rules

### 1. When to Skip a Stage
- **Skip `02-research/` (`vd-02`, `vd-03`)** on a Light Track personal page or simple single-page marketing site where the audience and copy are already defined.
- **Skip `04-information-architecture/` (`vd-05`) and `08-design-system/` (`vd-12`)** when building a single-screen prototype or 1-page site with fewer than 5 components.
- *Reason:* Unnecessary ceremony slows beginners and small projects down without improving user clarity.

### 2. When to Combine Stages
- Combine `01-discovery/` + `03-ux-strategy/` into `PROJECT-BRIEF.md` on Light Track projects and internal tools with known workflows.
- Combine `07-visual-design/` + `08-design-system/` when using an existing starter kit's token file (`tokens.css` / `index.css`).

### 3. When to Run Stages in Parallel
- Run `vd-02` (UX Research) + `vd-03` (Competitor Analysis) in parallel after `vd-01`.
- Run `vd-04` (User Flows) + `vd-05` (IA) in parallel once user tasks are clear.
- Run `vd-07`–`vd-10` (Visual, Typography, Colour, Spacing) in parallel after `vd-06` (Wireframes).
- Run `vd-19` (Browser QA) + `vd-21` (Design Review) in parallel after `vd-18` (Frontend UI Development).

### 4. When to Require Additional Review
- All workflows are evaluated against [`quality-standards/design-quality-framework.md`](../quality-standards/design-quality-framework.md) (`AUTOMATED` / `MANUAL` / `NOT TESTED`).
- **Mandatory `Accessibility Reviewer` (`vd-14`) + `Design Critic` (`vd-21`) gate** for: multi-step checkout, data tables with horizontal scroll, fixed mobile navigation bars, and modals/drawers (`Tab`/`Shift+Tab` focus trapping).
- **Mandatory Security Review** whenever forms handle authentication, payments, or external APIs (never expose secrets in `VITE_` or `NEXT_PUBLIC_` variables).
