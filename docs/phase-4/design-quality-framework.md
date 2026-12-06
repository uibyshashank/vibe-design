# Design Quality Framework (Phase 4)

The complete 5-dimension evaluation specification (UX, Visual, Accessibility, Engineering, and Product Quality) lives in [`quality-standards/design-quality-framework.md`](../../quality-standards/design-quality-framework.md), with a reusable project checklist in [`project-template/10-quality-assurance/QUALITY-EVALUATION.md`](../../project-template/10-quality-assurance/QUALITY-EVALUATION.md).

## Integration with Agents & Workflows
- **Engineering checks (`EQ-01`–`EQ-03`):** Run via `tsc --noEmit`, `npm run build`, `npm audit`, and `scripts/validation/validate_repo.py` (`AUTOMATED`).
- **Browser & A11y checks (`VQ-05`, `AC-01`–`AC-06`, `EQ-04`):** Owned by `Browser QA Engineer` and `Accessibility Reviewer` (`AUTOMATED` + `MANUAL`).
- **UX & Visual Critique (`UX-01`–`UX-05`, `VQ-01`–`VQ-04`, `PQ-01`–`PQ-02`):** Owned by `Design Critic` and `Project Manager` (`MANUAL`).
