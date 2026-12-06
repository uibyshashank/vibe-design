# Vibe Design

> **Design without boundaries. Build with intelligence.**

An open-source **guided Design Engineering system** that helps people move from a raw idea to a working, browser-validated digital product and a refined Figma file—through AI-assisted design, structured workflows, and measurable quality standards.

---

## What Vibe Design Does

Design is not limited to drawing static boxes in a design tool. Vibe Design connects product discovery, UX planning, visual direction, AI-assisted coding, live Chrome validation, Chrome-to-Figma import, and developer handoff into one coherent, tool-agnostic workflow.

Vibe Design does **not** replace design fundamentals, Figma, or software engineers. It gives you a structured way to use AI and code as design tools while keeping **you** responsible for usability, accessibility, and product quality.

## Who It Is For

Whether you have never opened a terminal or you lead a multi-squad design team, Vibe Design adapts to your experience level:

| Level | Who You Are | Where to Start |
| --- | --- | --- |
| **Level 0 — Absolute Beginner** | Never used Figma, HTML/CSS, React, or AI agents | [Guided Entry](getting-started/guided-entry.md) & [Level 0 Path](learning-paths/absolute-beginner.md) |
| **Level 1 — Beginner** | Learning layout, typography, colour, flows & wireframes | [Level 1 Path](learning-paths/beginner-designer.md) & [Design Knowledge](design-knowledge/README.md) |
| **Level 2 — Intermediate** | Building IA, interaction states, components & WCAG AA | [Level 2 Path](learning-paths/junior-designer.md) & [Skills](skills/README.md) |
| **Level 3 — Experienced** | Design engineering, browser QA & design-to-code parity | [Level 3 Path](learning-paths/mid-level-designer.md) & [Methodology](methodology/README.md) |
| **Level 4 — Senior & Design Lead** | 3-tier tokens, RFC governance, research & AI orchestration | [Senior Path](learning-paths/senior-designer.md) & [Design Lead Path](learning-paths/design-lead.md) |

## The Complete Design Engineering Journey

```mermaid
flowchart LR
    A[Idea & Discovery] --> B[Research & UX Strategy]
    B --> C[IA, Flows & Wireframes]
    C --> D[Visual Design & System]
    D --> E[AI-Assisted Development]
    E --> F[Browser Validation]
    F --> G[Chrome-to-Figma & Handoff]
```

See the full 15-stage specification in [Guided Workflow](docs/phase-4/guided-workflow.md).

## Light Track vs Standard Track

You do **not** have to run all 15 stages for every project:
- **Light Track (4 stages):** For Level 0 first projects, personal pages, or simple landing pages (`Discovery -> Visual Direction -> AI Build -> Browser QA`).
- **Standard Track (15 stages):** For SaaS dashboards, ecommerce storefronts, mobile apps, and internal tools—with parallel research, IA, and design tracks.

Start in 60 seconds with [Guided Entry](getting-started/guided-entry.md).

## Core Capabilities

- **Skill & Agent Orchestration:** 22 connected skills indexed with unique IDs (`vd-01`–`vd-22`), prerequisites, and parallel tracks in [`skills/index.json`](skills/index.json), coordinated by 9 non-overlapping specialist roles under [`agents/orchestration.md`](agents/orchestration.md) (with `Project Manager` as the single coordinator).
- **Reusable Project Workspace:** [`project-template/`](project-template/README.md) provides `PROJECT-BRIEF.md`, `PROJECT-STATUS.md`, `DECISION-LOG.md`, and 12 populated stage folders (`01-discovery/`–`12-documentation/`) that adapt to Light or Standard tracks.
- **5 Product-Category Workflows:** Adaptive playbooks in [`workflows/`](workflows/README.md) for [SaaS Dashboards](workflows/saas-dashboard.md), [Ecommerce](workflows/ecommerce.md), [Mobile Apps](workflows/mobile-app.md), [Marketing Websites](workflows/marketing-website.md), and [Internal Business Tools](workflows/internal-tool.md).
- **Design Quality Engine:** [`quality-standards/design-quality-framework.md`](quality-standards/design-quality-framework.md) evaluates UX, Visual, Accessibility (WCAG 2.2 AA), Engineering, and Product Quality using strict `AUTOMATED`, `MANUAL`, and `NOT TESTED` evidence labels—never arbitrary numerical scores.

## AI Tool Integrations & Design-to-Figma Workflow

Vibe Design's core knowledge (`skills/`, `methodology/`, `workflows/`, `quality-standards/`) is **tool-agnostic**. Tool-specific adapters live separately in [`integrations/`](integrations/README.md) (see [Tool Adapter Architecture](docs/phase-4/tool-adapters.md)):
- **Implemented & Live-Tested:** Google Antigravity (`integrations/antigravity/`) and Google Chrome DevTools (`integrations/chrome/`).
- **Documented / Partial:** Figma Chrome-to-Figma workflow (`integrations/figma/`, [Design-to-Figma Workflow](docs/phase-4/design-to-figma-workflow.md)). Live import of Roamly confirmed editable text and vector icons, while `position: fixed` navigation required manual Figma reconstruction (`FIG-02`).
- **Documented / Not Live-Tested:** Gemini, VS Code, and other AI agents (Cursor, Claude Code, v0, Bolt, Lovable) are documented via portable Markdown rules and prompts, not live-executed inside those third-party IDEs.

## Starter Kits, Examples & Case Studies

- **Starter Kits ([`starter-kits/`](starter-kits/README.md)):**
  - [Vanilla HTML/CSS/JS](starter-kits/vanilla-html-css/README.md) (zero build step)
  - [React + TypeScript + Tailwind CSS](starter-kits/react-typescript/README.md) (primary starter)
  - [Next.js + TypeScript + Tailwind CSS](starter-kits/nextjs/README.md) (full-stack React starter)
- **Working Examples & Decision Case Studies ([`examples/`](examples/README.md)):**
  - [PulseMetrics — SaaS Dashboard](examples/saas-dashboard/README.md) ([Case Study](examples/saas-dashboard/CASE-STUDY.md))
  - [Kanso Studio — Ecommerce Storefront](examples/ecommerce/README.md) ([Case Study](examples/ecommerce/CASE-STUDY.md))
  - [Roamly — Mobile-First App](examples/mobile-app/README.md) ([Case Study](examples/mobile-app/CASE-STUDY.md))

## Getting Started

1. Open [Guided Entry](getting-started/guided-entry.md) to pick your track and starter kit.
2. Check [Prerequisites](getting-started/prerequisites.md) and [Installation](getting-started/installation.md).
3. Copy [`project-template/`](project-template/README.md) when starting a new project, or run a starter kit directly using [Your First Project](getting-started/first-project.md).

## Repository Structure

| Directory | Purpose |
| --- | --- |
| [`getting-started/`](getting-started/README.md) | Guided entry, setup, plain-English terminology, and troubleshooting |
| [`learning-paths/`](learning-paths/README.md) | Structured Levels 0–4 paths with exercises and evaluation criteria |
| [`workflows/`](workflows/README.md) | 5 adaptive product-category workflows and skipping/parallel rules |
| [`project-template/`](project-template/README.md) | Reusable project workspace with brief, status, decision log, and QA |
| [`methodology/`](methodology/README.md) | Core Vibe Design philosophy and stage-by-stage guides |
| [`skills/`](skills/README.md) | 22 foundational skills + machine-readable [`index.json`](skills/index.json) |
| [`agents/`](agents/README.md) | 9 specialist roles, global rules, and [`orchestration.md`](agents/orchestration.md) |
| [`prompts/`](prompts/README.md) | Reusable prompts mapped to workflow stages |
| [`design-knowledge/`](design-knowledge/README.md) | Core UI/UX theory, Gestalt, UX laws, typography, colour, and a11y |
| [`design-resources/`](design-resources/README.md) | Verified tools, GitHub repos, and audited external skills |
| [`integrations/`](integrations/README.md) | Tool-specific adapters (Antigravity, Chrome, Figma, VS Code, others) |
| [`starter-kits/`](starter-kits/README.md) | Working Vanilla, React+TS, and Next.js templates |
| [`examples/`](examples/README.md) | 3 working applications with decision-making case studies |
| [`quality-standards/`](quality-standards/README.md) | Design Quality Engine and 7 engineering/UX/security gates |
| [`scripts/`](scripts/README.md) | Automated repository, link, skill DAG, and secret validation |
| [`docs/`](docs/README.md) | Architecture, roadmap, FAQ, glossary, and Phase 3–4 audit reports |

## Contributing, Security & Licensing

- **Contributing:** Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Governance is documented in [GOVERNANCE.md](GOVERNANCE.md) and support in [SUPPORT.md](SUPPORT.md).
- **Security:** See [SECURITY.md](SECURITY.md) and [Quality Standards — Security](quality-standards/security.md). Never commit `.env` files, API keys, or personal paths.
- **Licence:** Original Vibe Design code, templates, and documentation are released under the [MIT License](LICENSE). Third-party libraries, tools, and external skills retain their own licences — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Roadmap & Current Limitations

- **Current Status:** Phase 4 (Guided Design Engineering System) complete; all 5 Node.js projects pass TypeScript checks, production builds, and `npm audit` (0 vulnerabilities).
- **Known Limitations:** Live Chrome-to-Figma import omits `position: fixed` bars (requiring manual reconstruction in Figma); Marketing Website and Internal Tool workflows are verified by structural walkthroughs rather than standalone codebases in `examples/`; post-`VIS-02` Vanilla HTML CSS extraction is verified by code inspection and `validate_repo.py` (`NOT TESTED` in a separate post-edit Chrome screenshot).
- See the [Public Roadmap](docs/roadmap.md) and [Phase 4 Closure Report](docs/phase-4/FINAL-CLOSURE-REPORT.md) for details.
