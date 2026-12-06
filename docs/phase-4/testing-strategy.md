# Phase 4 — Testing Strategy

Vibe Design separates **automated repository/code checks** from **manual browser/Figma inspections** and never conflates them.

## 1. Automated Checks (`AUTOMATED`)
- **Repository Validator (`python3 scripts/validation/validate_repo.py`):**
  - `markdown`: Required root governance files & non-empty Markdown.
  - `skills`: 11-section skill metadata + `skills/index.json` JSON validity, 22-skill completeness, valid file/agent paths, and cycle-free DAG check.
  - `links`: Relative internal Markdown link resolution across all `.md` files.
  - `duplicates`: Duplicate URL detection in `design-resources/`.
  - `secrets`: Scans for accidental API keys, `.env` files, and personal home paths.
- **Node.js Starter & Example Checks (5 projects):**
  - `npm run typecheck` (`tsc --noEmit`)
  - `npm run build` (`vite build` / `next build`)
  - `npm audit` (dependency vulnerability check)

## 2. Manual & Browser Checks (`MANUAL`)
- **Live Chrome QA:** `375×812`, `768×1024`, `1440×900` viewports, keyboard focus traps (`Tab`/`Shift+Tab`/`Escape`), focus restoration, console errors, and Lighthouse Accessibility.
- **Chrome-to-Figma Inspection:** Text editability, SVG vector fidelity, Auto Layout structure, and `position: fixed` element checks.
- **Documentation Walkthroughs:** Level 0–4 learning path usability and Marketing/Internal Tool structural walkthroughs.
