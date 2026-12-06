# Workflow 3: Mobile Applications (Mobile-First Web / PWA)

**Reference Example:** [`examples/mobile-app/`](../examples/mobile-app/README.md) (*Roamly*)

## 1. Project Suitability
Mobile-first web apps, travel/productivity companions, and thumb-zone-optimised tools (`375×812` primary viewport).

## 2. Initial Information Required
- Primary on-the-go user tasks and offline/low-connectivity expectations.
- Top-level tab structure (`3–5` bottom tabs max).

## 3. Discovery & Research Requirements
- Mandatory `vd-01` + `vd-02` (check Apple HIG / Material 3 mobile ergonomics and `>= 44×44px` touch targets).

## 4. Recommended Skills (`skills/index.json`)
`vd-01` -> `vd-02` -> `vd-04`, `vd-05` -> `vd-06` -> `vd-07`–`vd-10` -> `vd-11` -> `vd-13`, `vd-14`, `vd-15`, `vd-16` -> `vd-18` -> `vd-19`, `vd-21` -> `vd-20` -> `vd-22`.

## 5. Recommended Agents
`Project Manager` (coordinator), `Design Researcher`, `UX Designer`, `UI Designer`, `Frontend Engineer`, `Accessibility Reviewer`, `Browser QA Engineer`, `Design Critic`.

## 6. UX & Design Deliverables
- Bottom-tab IA (`Trips`, `Expenses`, `Checklist`), thumb-zone wireframe (`375px` first), bottom-sheet/modal form flow with inline validation, and offline/empty states.

## 7. Development Approach
- Primary starter: `starter-kits/react-typescript/` with `max-w-md` centred shell on desktop.
- Enforce `min-h-[44px]` on all buttons/inputs, `min-h-[56px]` on bottom tabs, `aria-invalid` + `aria-describedby` on form errors, and `pb-24` clearance above fixed bottom nav.

## 8. QA & Figma Handoff Requirements
- Test `375×812` primary viewport in Chrome (tab switching, modal focus trap, toast above bottom nav, offline alert).
- **Important Figma Limitation (`FIG-02`):** `position: fixed` bottom navigation bars may be omitted by Chrome-to-Figma importers, manually reconstruct the `56px` bottom tab bar frame in Figma during Refinement (`vd-20`).

## 9. Completion Criteria
- [ ] All touch targets `>= 44×44px`; zero horizontal overflow at `375×812`.
- [ ] Bottom nav, modal validation, and offline banner verified in Chrome; Figma bottom nav documented.

## 10. Light vs Standard Track Variations
- **Light Track:** Single-tab mobile utility without offline banner; skip `vd-12`.
- **Standard Track:** Multi-tab navigation, modal/sheet validation, offline state, and Figma reconstruction.
