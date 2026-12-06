# Workflow 5: Internal Business Tools

## 1. Project Suitability
Operations consoles, support triage queues, inventory trackers, and approval dashboards where task speed and accuracy matter more than brand storytelling.

## 2. Initial Information Required
- Exact staff workflow, permissions/roles, and edge-case failure modes.

## 3. Discovery & Research Requirements
- Mandatory `vd-01` (interview/observe 1–2 internal operators if available). Skip public competitor marketing analysis (`vd-03`) unless evaluating off-the-shelf patterns.

## 4. Recommended Skills (`skills/index.json`)
`vd-01` -> `vd-04`, `vd-05` -> `vd-06` -> `vd-08`, `vd-09`, `vd-10` -> `vd-11` -> `vd-13`, `vd-14`, `vd-15` -> `vd-18` -> `vd-19` -> `vd-22`.

## 5. Recommended Agents
`Project Manager` (coordinator), `UX Designer`, `Design System Architect`, `Frontend Engineer`, `Accessibility Reviewer`, `Browser QA Engineer`. *(Lean `UI Designer` involvement, reuse existing tokens.)*

## 6. UX & Design Deliverables
- Task-optimised IA, keyboard-friendly forms/tables, confirmation dialogs for destructive actions, and clear inline error recovery.

## 7. Development Approach
- Primary starter: `starter-kits/react-typescript/` or `starter-kits/nextjs/`.
- Prioritise keyboard efficiency (`Tab`, `Enter`, `Escape`), high-contrast status badges, and explicit server/client env var separation (`SECURITY.md`).

## 8. QA & Figma Handoff Requirements
- Test error states, empty states, duplicate-submit prevention (`loading`/`disabled`), and keyboard-only form completion in Chrome.
- Figma import (`vd-20`) is optional for internal tools unless design sign-off is required.

## 9. Completion Criteria
- [ ] Operators can complete the core workflow using keyboard only.
- [ ] Destructive actions require confirmation; zero secrets in frontend code.

## 10. Light vs Standard Track Variations
- **Light Track:** Single-form intake or lookup tool; skip `vd-05`, `vd-12`, and `vd-20`.
- **Standard Track:** Multi-role workspace with tables, filters, and audit-safe confirmation modals.
