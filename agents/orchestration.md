# Agent Orchestration Model

This document defines how Vibe Design's 9 specialised agents collaborate without duplicating work, contradicting each other, or modifying unrelated files.

> **Tool-Agnostic Principle:** These orchestration rules apply in Google Antigravity, Cursor, Claude Code, or any multi-agent environment. Tool-specific syntax lives separately in [`integrations/`](../integrations/README.md).

---

## 1. Primary Coordinator
- **Coordinator:** [`Project Manager`](project-manager.md) is the **single primary coordinator** for every workflow.
- **Role:** Breaks the request into stages, selects either the **Light Track** (Level 0 / simple landing page) or **Standard Track** (full product), activates only the specialists needed for the current stage, and pauses for human approval before consequential changes.

## 2. Non-Overlapping Specialist Matrix

| Agent | Owns | Does NOT Touch | Mapped Skills (`skills/index.json`) |
| --- | --- | --- | --- |
| **Project Manager** | Scope, plan, stage transitions, handoff | Visual styling, code edits | `vd-01` |
| **Design Researcher** | Competitor analysis, user needs, sources | Wireframes, production code | `vd-02`, `vd-03` |
| **UX Designer** | IA, user flows, wireframes, state logic | Colour palettes, CSS tokens | `vd-04`, `vd-05`, `vd-06`, `vd-15` |
| **UI Designer** | Visual direction, typography, colour, layout | Backend logic, QA sign-off | `vd-07`, `vd-08`, `vd-09`, `vd-10`, `vd-17`, `vd-20` |
| **Design System Architect** | Token tiers, component contracts, handoff | One-off page copy | `vd-08`–`vd-12`, `vd-22` |
| **Frontend Engineer** | Semantic HTML, TS/React/CSS, real states | Changing product scope | `vd-13`, `vd-15`–`vd-18`, `vd-22` |
| **Accessibility Reviewer** | WCAG 2.2 AA, keyboard traps, ARIA, contrast | Redesigning brand identity | `vd-14` |
| **Browser QA Engineer** | Live Chrome testing, viewports, console | Editing product requirements | `vd-19`, `vd-20` |
| **Design Critic** | Objective critique, anti-AI-slop review | Writing production features | `vd-21` |

## 3. Handoff Contract (Between Any Two Agents)
Every handoff must pass a concise structured packet:
1. **Goal & Scope:** What is being handed off and which files/screens are in scope.
2. **Inputs Produced:** Links or paths to artefacts (Discovery Brief, Wireframe, Tokens, Build).
3. **Constraints:** Non-goals, target breakpoints (`375`, `768`, `1440`), and WCAG AA rules.
4. **Evidence Status:** Honest label (`[VERIFIED]`, `[PARTIAL]`, `[BLOCKED]`, `[NOT TESTED]`).

## 4. Anti-Duplication & Evidence Rules
- **No unnecessary activation:** On a Light Track task (e.g., tweaking a button or building a simple 1-page site), skip Design Researcher and Design System Architect.
- **No contradictory edits:** Only **Frontend Engineer** modifies application code during implementation; **Accessibility Reviewer** and **Design Critic** report defects back through the coordinator or apply scoped fixes when explicitly tasked.
- **Strict Evidence Rule:** No agent may claim to have inspected a browser, Figma file, repository, or external URL unless it actually executed the check and observed the output.

## 5. Quality Evaluation Responsibilities
All quality checks follow [`quality-standards/design-quality-framework.md`](../quality-standards/design-quality-framework.md) using `AUTOMATED`, `MANUAL`, or `NOT TESTED` labels:
- **Frontend Engineer:** Verifies `EQ-01`–`EQ-03` (`tsc --noEmit`, `npm run build`, `npm audit`).
- **Browser QA Engineer & Accessibility Reviewer:** Verify `VQ-05`, `AC-01`–`AC-06`, and `EQ-04` in Chrome.
- **Design Critic & Project Manager:** Verify `UX-01`–`UX-05`, `VQ-01`–`VQ-04`, and `PQ-01`–`PQ-02`.
