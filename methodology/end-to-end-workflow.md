# End-to-End Workflow

## 1. What Is This?
The 11-stage Vibe Design pipeline takes you from a raw idea to a browser-validated interface, a refined Figma file, and a clean developer handoff.

```mermaid
flowchart TD
    S1[1. Idea] --> S2[2. Research]
    S2 --> S3[3. Product Understanding]
    S3 --> S4[4. UX Planning]
    S4 --> S5[5. Design Direction]
    S5 --> S6[6. AI-Assisted Development]
    S6 --> S7[7. Live Browser Preview]
    S7 --> S8[8. Visual & Functional Validation]
    S8 -->|Issues found| S6
    S8 -->|Passed| S9[9. Chrome-to-Figma Import]
    S9 --> S10[10. Figma Refinement]
    S10 --> S11[11. Final Design Handoff]
```

## 2. Stage Summary

| Stage | Goal | Key Output | Guide |
| --- | --- | --- | --- |
| 1–3. Idea, Research, Product Understanding | Define audience, problem, and scope | Product brief & competitor notes | [Product Discovery](product-discovery.md), [UX Research](ux-research.md) |
| 4. UX Planning | Map user flows and structure | User flow & site/screen map | [Information Architecture](information-architecture.md) |
| 5. Design Direction | Set typography, colour, spacing, grid | Design tokens & style direction | [Design Direction](design-direction.md) |
| 6. AI-Assisted Development | Build real components & all states | Working local web app | [Vibe Coding](vibe-coding.md) |
| 7–8. Live Preview & Validation | Test visuals, interactions, & a11y | QA checklist & fixes | [Browser Validation](browser-validation.md) |
| 9. Chrome-to-Figma Import | Capture live pages into Figma | Imported Figma frames | [Chrome-to-Figma](chrome-to-figma.md) |
| 10. Figma Refinement | Clean layers, components, & polish | Structured Figma file | [Design Refinement](design-refinement.md) |
| 11. Final Design Handoff | Align Figma & code for engineering | Handoff package | [Developer Handoff](developer-handoff.md) |
