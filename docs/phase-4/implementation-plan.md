# Phase 4 — Guided Design Engineering System: Implementation Plan

**Milestone:** 4.1 — Architecture and Workflow Design  
**Date:** 2026-12-06  
**Status:** Proposed — Awaiting User Approval before Milestone 4.2 Implementation

---

## 1. Existing Architecture Assessment

Based on direct inspection of the Vibe Design workspace root and [`docs/phase-3/FINAL-CLOSURE-REPORT.md`](../phase-3/FINAL-CLOSURE-REPORT.md):

- **Strengths:**
  - Clean modular top-level directories (`getting-started/`, `learning-paths/`, `methodology/`, `agents/`, `skills/`, `prompts/`, `design-knowledge/`, `design-resources/`, `integrations/`, `starter-kits/`, `examples/`, `quality-standards/`, `scripts/`, `docs/`).
  - 22 foundational skills in `skills/` following a consistent 11-section Markdown format.
  - 9 specialised agent roles in `agents/` sharing `agents/global-rules.md`.
  - 3 working starter kits (`vanilla-html-css`, `react-typescript`, `nextjs`) and 3 working example apps (`saas-dashboard`, `ecommerce`, `mobile-app`), all passing `tsc --noEmit`, production builds, `npm audit` (0 vulnerabilities), and live Chrome QA (Lighthouse Accessibility 100).
  - Automated non-destructive validation (`scripts/validation/validate_repo.py`) checking Markdown, links, skill sections, duplicate URLs, and secrets.
- **Architectural Tension Observed:**
  - Vibe Design currently reads like a **well-organised reference library**, not yet a **guided, step-by-step execution system** that adapts to a user's experience level (0–4) and product type (SaaS, ecommerce, mobile, marketing, internal tool).

---

## 2. Current Capability Map

| Area | Current State | Location |
| --- | --- | --- |
| **Onboarding** | 7 getting-started docs + 7 learning-path docs (Levels 0–4) | `getting-started/`, `learning-paths/` |
| **Workflow** | 12 methodology docs covering 11 stages | `methodology/` |
| **Skills** | 22 skills with `Related Skills` links, no machine-readable index or dependency graph | `skills/` |
| **Agents** | 9 role files + `global-rules.md`, no explicit handoff/orchestration protocol | `agents/` |
| **Prompts** | 14 standalone stage prompts | `prompts/` |
| **Starters & Examples** | 3 starters + 3 working apps (`PulseMetrics`, `Kanso Studio`, `Roamly`) | `starter-kits/`, `examples/` |
| **Quality & Security** | 7 quality-standard docs + `validate_repo.py` | `quality-standards/`, `scripts/` |
| **Tool Integrations** | 6 integration READMEs; Antigravity/tool-agnostic separation is implicit, not formalised | `integrations/` |

---

## 3. Missing Capability Analysis (Mapped to Workstreams 01–10)

| Workstream | Identified Gap |
| --- | --- |
| **01 — Unified Entry Point** | No single guided "Start Here" decision router that maps *Idea + Experience Level + Product Type* to an exact lightweight or full workflow. |
| **02 — Experience-Based Learning Paths** | Existing `learning-paths/` lack structured **learning objectives, practical exercises, expected deliverables, and evaluation criteria** per level, and Level 0 lacks plain-English explanations of "what is a digital product / UI / UX / wireframe / design system". |
| **03 — Connected Skill System** | Skills lack unique IDs (`vd-01`…`vd-22`), machine-readable metadata (`skills/index.json`), experience-level tags, prerequisite/parallel dependency maps, and mapped agent roles. |
| **04 — Specialised Agent Orchestration** | `agents/` defines roles and boundaries, but lacks a formal **orchestration model** (single primary coordinator per workflow, explicit handoff payload, shared context, and anti-duplication rules). |
| **05 — Project Workspace** | No reusable, lightweight project workspace template (`project-template/` or `workspaces/`) showing where discovery, research, IA, tokens, code, QA, and handoff artefacts live. |
| **06 — Product Workflow Engine** | No adaptive playbooks for the 5 product categories (SaaS dashboards, ecommerce, mobile apps, marketing sites, internal tools) that scale research/UX rigour to project complexity. |
| **07 — Design Quality Engine** | `quality-standards/` defines 7 qualitative docs, but lacks a unified, non-arbitrary evaluation matrix separating **automated checks**, **manual reviews**, and **untested criteria**. |
| **08 — Design-to-Code-to-Figma** | `methodology/chrome-to-figma.md` needs integration of Phase 3.2/3.3 empirical findings (e.g., `position: fixed` omission `FIG-02`, manual bottom-nav reconstruction, editable text/SVG vector expectations). |
| **09 — Starter Kit Improvements** | Starters work and pass Lighthouse 100; minor gap `VIS-02` (inline styles in `vanilla-html-css/index.html`) and clearer guided-workflow README links. |
| **10 — Practical Project Examples** | `examples/` are working codebases, but lack **learning case studies** explaining *why* product, UX, design direction, component, QA, and Figma decisions were made. |
| **Tool-Agnostic Separation** | Universal UX/design knowledge vs tool-specific adapters (Antigravity, Cursor, Claude Code, VS Code) should be explicitly separated in `integrations/` and `docs/phase-4/tool-adapters.md`. |

---

## 4. Proposed Phase 4 Architecture

1. **No New Heavy Application Framework:** Keep the guided entry experience as a **Markdown-first Guided Workflow Router + lightweight machine-readable `skills/index.json`** (zero new npm frameworks or runtime bloat, 100% usable by people who only want Markdown prompts and docs).
2. **Two-Layer Separation (Tool-Agnostic Core vs Tool Adapters):**
   - **Universal Core:** `methodology/`, `skills/`, `design-knowledge/`, `quality-standards/`, `workflows/`, `project-template/`.
   - **Tool-Specific Adapters:** `integrations/antigravity/`, `integrations/other-ai-agents/`, `agents/` (adapter instructions referencing the universal core).
3. **Adaptive Complexity Tiers:**
   - **Light Track** (e.g., marketing landing page / Level 0 first project): Discovery -> Design Direction -> Build -> Browser QA.
   - **Standard Track** (e.g., SaaS feature / mobile app): Full 11–15 stage pipeline with parallel research/IA where appropriate.

---

## 5. Workstream Dependency Map

```mermaid
flowchart TD
    M41[4.1 Architecture & Plan] --> M42[4.2 Unified Entry & Learning Paths]
    M41 --> M43[4.3 Connected Skills & Agent Orchestration]
    M42 --> M44[4.4 Project Workspace & Product Workflows]
    M43 --> M44
    M44 --> M45[4.5 Quality Engine, Figma, Starters & Examples]
    M45 --> M46[4.6 Full Validation & Root README Update]
```

---

## 6. File & Folder Change Plan

| Milestone | Planned Additions & Targeted Updates |
| --- | --- |
| **4.1 (Current)** | `docs/phase-4/README.md`, `docs/phase-4/implementation-plan.md` |
| **4.2** | `START-HERE.md` (or `getting-started/guided-entry.md` to keep root clean), `docs/phase-4/guided-workflow.md`, `docs/phase-4/learning-paths.md`, targeted upgrades to `learning-paths/*.md` |
| **4.3** | `skills/index.json` (machine-readable skill graph), `docs/phase-4/skill-orchestration.md`, `docs/phase-4/agent-orchestration.md`, `agents/orchestration.md`, metadata enrichment on `skills/*/*.md` |
| **4.4** | `project-template/` (reusable workspace starter with `README.md` + stage templates, no empty junk folders), `workflows/` (5 product-category playbooks), `docs/phase-4/project-workspace.md`, `docs/phase-4/product-workflows.md` |
| **4.5** | `docs/phase-4/design-quality-framework.md`, `docs/phase-4/design-to-figma-workflow.md`, `docs/phase-4/tool-adapters.md`, case-study docs in `examples/*/CASE-STUDY.md`, minor `VIS-02` cleanup in `starter-kits/vanilla-html-css/` |
| **4.6** | `docs/phase-4/testing-strategy.md`, `docs/phase-4/issue-tracker.md`, `docs/phase-4/architecture.md`, `scripts/validation/validate_repo.py` extension (validate `skills/index.json`), final root `README.md` update |

---

## 7. Risks & Technical Considerations

1. **Scope Bloat / Over-Engineering:** Adding rigid 11-folder project templates for simple landing pages would frustrate Level 0–1 users. *Mitigation:* Provide Light vs Standard workspace tracks; never require empty folders.
2. **Tool Lock-In:** Coupling skills to Antigravity-only commands breaks tool-agnostic usability. *Mitigation:* Keep `skills/` universal and isolate tool syntax in `integrations/` and `tool-adapters.md`.
3. **Fake Numeric Quality Scores:** Presenting an arbitrary "92/100" quality score misleads users. *Mitigation:* Design Quality Engine strictly reports `Automated Pass/Fail`, `Manual Review Pass/Fail`, and `Not Tested`.
4. **Breaking Existing Links or Builds:** Modifying `skills/`, `learning-paths/`, or `starter-kits/vanilla-html-css/` must not break `validate_repo.py` or existing starter builds.

---

## 8. Milestone Acceptance Criteria

- **4.1:** Inspection report and implementation plan saved in `docs/phase-4/implementation-plan.md` and `docs/phase-4/README.md`; user approval obtained before 4.2.
- **4.2:** Single guided entry point + all 5 learning paths updated with objectives, prerequisites, exercises, deliverables, and evaluation criteria; `validate_repo.py` passes.
- **4.3:** `skills/index.json` valid JSON mapping all 22 skills (IDs, levels, prerequisites, outputs, agents); agent orchestration doc defines 1 coordinator + handoff protocol with zero contradictions.
- **4.4:** Reusable `project-template/` and 5 adaptive product-category workflows created and cross-checked against existing examples.
- **4.5:** Quality evaluation matrix separates automated vs manual vs untested checks; `design-to-figma-workflow.md` incorporates Phase 3.2/3.3 evidence; all 3 examples include decision case studies; `VIS-02` resolved.
- **4.6:** `validate_repo.py` (extended for `skills/index.json`), all 5 Node `typecheck`/`build`/`npm audit` checks, and documentation consistency pass; root `README.md` updated last.
