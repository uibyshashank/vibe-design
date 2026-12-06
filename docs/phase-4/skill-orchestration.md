# Connected Skill System (`skills/index.json`)

All 22 foundational skills are indexed in [`skills/index.json`](../../skills/index.json) with unique IDs (`vd-01`–`vd-22`), experience levels (`0`–`4`), prerequisites, parallel tracks, inputs, outputs, mapped agents, and measurable validation criteria.

## Dependency Graph (With Parallel Tracks)

```mermaid
flowchart TD
    VD01[vd-01 Product Discovery] --> VD02[vd-02 UX Research]
    VD01 --> VD03[vd-03 Competitor Analysis]
    VD01 --> VD04[vd-04 User Flows]
    VD01 --> VD05[vd-05 Info Architecture]
    VD04 & VD05 --> VD06[vd-06 Wireframe Planning]
    VD06 --> VD07[vd-07 Visual Design]
    VD06 --> VD08[vd-08 Typography]
    VD06 --> VD09[vd-09 Colour Systems]
    VD06 --> VD10[vd-10 Spacing & Layout]
    VD08 & VD09 & VD10 --> VD11[vd-11 Component Architecture]
    VD08 & VD09 & VD10 --> VD12[vd-12 Design Systems]
    VD10 --> VD13[vd-13 Responsive UI]
    VD09 & VD11 --> VD14[vd-14 Accessibility]
    VD04 & VD11 --> VD15[vd-15 Interaction Design]
    VD15 --> VD16[vd-16 Microinteractions]
    VD07 --> VD17[vd-17 Animation Direction]
    VD11 & VD13 & VD14 & VD15 --> VD18[vd-18 Frontend UI Dev]
    VD18 --> VD19[vd-19 Browser QA]
    VD18 --> VD21[vd-21 Design Review]
    VD19 --> VD20[vd-20 Chrome-to-Figma]
    VD19 & VD21 --> VD22[vd-22 Design Handoff]
```

## Parallel Execution Rules
- `vd-02` (UX Research) and `vd-03` (Competitor Analysis) can run in parallel after `vd-01`.
- `vd-04` (User Flows) and `vd-05` (IA) can run in parallel after `vd-01`.
- `vd-07`–`vd-10` (Visual, Typography, Colour, Spacing) can run in parallel after `vd-06`.
- `vd-13` (Responsive), `vd-14` (Accessibility), and `vd-15` (Interaction Design) reinforce each other before/during `vd-18`.
- `vd-19` (Browser QA) and `vd-21` (Design Review) can run in parallel after `vd-18`.
