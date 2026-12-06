# Phase 4 — System Architecture

Vibe Design is structured as a **two-layer, Markdown-first Design Engineering System** with a lightweight machine-readable skill index (`skills/index.json`) and zero heavy runtime frameworks.

## 1. Two-Layer Separation

| Layer | Purpose | Directories |
| --- | --- | --- |
| **Universal Knowledge Layer** | Tool-agnostic UX methods, 22 skills (`vd-01`–`vd-22`), 5 product workflows, reusable project workspace, Design Quality Engine, and design knowledge | `methodology/`, `skills/`, `workflows/`, `project-template/`, `quality-standards/`, `design-knowledge/`, `prompts/` |
| **Tool Adapter Layer** | Environment-specific instructions and browser/Figma integrations | `integrations/`, `agents/` |

## 2. Connected Execution Flow
1. **Entry:** [`getting-started/guided-entry.md`](../../getting-started/guided-entry.md) routes users by *Experience Level (0–4)* and *Track (Light vs Standard)*.
2. **Workspace:** [`project-template/`](../../project-template/README.md) holds project-specific discovery, flows, tokens, QA, and handoff artefacts.
3. **Orchestration:** [`skills/index.json`](../../skills/index.json) + [`agents/orchestration.md`](../../agents/orchestration.md) coordinate specialists under `Project Manager`.
4. **Quality Gate:** [`quality-standards/design-quality-framework.md`](../../quality-standards/design-quality-framework.md) classifies all checks as `AUTOMATED`, `MANUAL`, or `NOT TESTED`.
