# Guided Workflow

Vibe Design connects 15 stages from **Idea** to **Developer Handoff**. You do **not** need to run all 15 stages for every project, choose the **Light Track** for simple pages or the **Standard Track** for full products.

```mermaid
flowchart TD
    S1[1. Idea] --> S2[2. Product Discovery]
    S2 --> S3[3. Research]
    S3 --> S4[4. Product Understanding]
    S4 --> S5[5. UX Strategy]
    S5 --> S6[6. Information Architecture]
    S6 --> S7[7. User Flows]
    S7 --> S8[8. Wireframes]
    S8 --> S9[9. Visual Design]
    S9 --> S10[10. Design System]
    S10 --> S11[11. AI-Assisted Development]
    S11 --> S12[12. Browser Validation]
    S12 -->|Defects found| S11
    S12 -->|Passed| S13[13. Chrome-to-Figma Import]
    S13 --> S14[14. Figma Refinement]
    S14 --> S15[15. Developer Handoff]
```

## Light Track
Use for Level 0 learning projects, personal pages, or simple landing pages:
- **Stages:** `1–2 (Idea & Discovery)` -> `9 (Visual Direction)` -> `11 (AI Build)` -> `12 (Browser Validation)`.
- **Skip:** Heavy competitor matrices, multi-screen IA, and enterprise design-system governance.

## Standard Track
Use for SaaS dashboards, ecommerce storefronts, mobile apps, and production features:

| Stage | Purpose | Inputs | Outputs | Quality Check & Done Criteria |
| --- | --- | --- | --- | --- |
| **1–2. Idea & Product Discovery** | Define problem, audience, v1 scope | Raw idea | 1-page Discovery Brief | Top 3 tasks & explicit non-goals defined |
| **3–4. Research & Product Understanding** | Gather evidence & conventions | Discovery Brief | Competitor & UX notes | Real sources cited; assumptions separated |
| **5–6. UX Strategy & IA** | Structure navigation & content | Research notes | Navigation map (`<= 7` top items) | Core tasks reachable in `<= 3` clicks |
| **7. User Flows** | Map happy path + edge cases | IA map | Mermaid flow + state list | Empty, error, loading, cancel mapped |
| **8. Wireframes** | Establish hierarchy before styling | User flows | Low-fi mobile + desktop layout | Primary action clear without colour |
| **9–10. Visual Design & Design System** | Define tokens & reusable components | Wireframes | CSS tokens + component list | WCAG AA contrast (`>= 4.5:1`) verified |
| **11. AI-Assisted Development** | Build semantic, accessible UI | Tokens + Wireframes | Working local app | `tsc --noEmit` & `npm run build` pass |
| **12. Browser Validation** | Verify visuals, states & keyboard | Running `localhost` app | QA checklist | Zero console errors; `375/768/1440` pass |
| **13. Chrome-to-Figma Import** | Capture live DOM into Figma | Validated Chrome page | Raw Figma captures | Text editable; missing fixed bars noted |
| **14. Figma Refinement** | Clean layers & build components | Raw captures | Structured Figma file | Components & styles match code tokens |
| **15. Developer Handoff** | Align Figma & code for shipping | Refined Figma + code | Handoff package | All states & a11y notes documented |
