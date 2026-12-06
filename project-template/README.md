# Project Workspace Template

Copy this `project-template/` folder when starting a new Vibe Design project (for example, rename the copy to `my-project/`). It keeps your product thinking, design decisions, code notes, QA results, and handoff artefacts in one predictable place.

## Track Selection (Do Not Overcomplicate Simple Projects)

- **Light Track** (Level 0, landing pages, quick prototypes):
  Use only `PROJECT-BRIEF.md`, `PROJECT-STATUS.md`, `01-discovery/`, `07-visual-design/`, `09-development/`, and `10-quality-assurance/`. You may delete or ignore the other stage folders.
- **Standard Track** (SaaS dashboards, ecommerce, mobile apps, internal tools):
  Use all relevant stages below, running parallel stages (`02-research/` + `04-information-architecture/` + `05-user-flows/`) together where helpful.

## Workspace Map

| File / Folder | Purpose | Mapped Skills (`skills/index.json`) |
| --- | --- | --- |
| [`PROJECT-BRIEF.md`](PROJECT-BRIEF.md) | Problem, audience, scope, track choice | `vd-01` |
| [`PROJECT-STATUS.md`](PROJECT-STATUS.md) | Live stage status & evidence labels | Coordinator (`Project Manager`) |
| [`DECISION-LOG.md`](DECISION-LOG.md) | Why key product/UX/tech choices were made | All |
| `01-discovery/` | Problem statement, user goals, non-goals | `vd-01` |
| `02-research/` | Competitor notes & UX conventions *(Optional on Light Track)* | `vd-02`, `vd-03` |
| `03-ux-strategy/` | Core value, key journeys, success metrics *(Optional on Light Track)* | `vd-01`, `vd-04` |
| `04-information-architecture/` | Navigation map & screen hierarchy *(Optional on Light Track)* | `vd-05` |
| `05-user-flows/` | Mermaid flowcharts & edge-case states | `vd-04`, `vd-15` |
| `06-wireframes/` | Low-fidelity layout & mobile/desktop priority | `vd-06` |
| `07-visual-design/` | Typography, colour, spacing direction | `vd-07`–`vd-10`, `vd-17` |
| `08-design-system/` | CSS tokens & Component Contracts *(Optional on Light Track)* | `vd-11`, `vd-12` |
| `09-development/` | Implementation notes & starter/stack choice | `vd-13`–`vd-18` |
| `10-quality-assurance/` | Chrome Browser QA & WCAG AA checklist | `vd-14`, `vd-19`, `vd-21` |
| `11-figma-handoff/` | Chrome-to-Figma capture notes & dev handoff | `vd-20`, `vd-22` |
| `12-documentation/` | Project README, setup notes & changelog | `vd-22` |
