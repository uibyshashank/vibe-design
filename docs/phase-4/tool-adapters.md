# Tool Adapter Architecture (Phase 4)

Vibe Design separates **Universal Design Engineering Knowledge** from **Tool-Specific Adapters** so the methodology never locks you into one vendor.

## 1. Two-Layer Separation

| Layer | Contains | Location |
| --- | --- | --- |
| **Universal Layer** | UX methods, product discovery, design principles, research, WCAG 2.2 AA, Quality Engine, 5 product workflows, 22 skill specs (`vd-01`–`vd-22`), `project-template/` | `methodology/`, `skills/`, `design-knowledge/`, `quality-standards/`, `workflows/`, `project-template/` |
| **Tool Adapter Layer** | Antigravity instructions, agent orchestration bindings, Chrome DevTools & Figma integration guides, other-agent adapter notes | `integrations/`, `agents/` |

## 2. Honest Integration Status

| Integration | Location | Status | Notes |
| --- | --- | --- | --- |
| **Google Antigravity** | `integrations/antigravity/` | `IMPLEMENTED` | Primary execution environment; tested with subagents, skills, and `validate_repo.py`. |
| **Google Chrome (DevTools)** | `integrations/chrome/` | `IMPLEMENTED` | Live Chrome QA verified across all 6 apps at `375`, `768`, `1440` with Lighthouse 100. |
| **Figma (Chrome-to-Figma)** | `integrations/figma/` | `DOCUMENTED` / `PARTIAL` | Live import verified on Roamly (`FIG-01`); `position: fixed` omission (`FIG-02`) and extension metadata (`FIG-03`) documented. |
| **Gemini** | `integrations/gemini/` | `DOCUMENTED` | Usage guidance documented; no custom standalone CLI wrapper built. |
| **VS Code** | `integrations/vscode/` | `DOCUMENTED` | Recommended extensions & terminal workflow documented. |
| **Other AI Agents (Cursor, Claude Code, v0, Bolt, Lovable)** | `integrations/other-ai-agents/` | `DOCUMENTED` / `NOT TESTED` | Portable Markdown rules & prompts documented; not live-executed inside those third-party IDEs in Phase 3/4. |
