# Level 4+ — Design Lead & DesignOps

**Who this is for:** Design leaders, principals, and DesignOps specialists establishing AI-assisted workflows, governance, accessibility standards, and cross-functional engineering alignment across teams.

## 1. Learning Objectives
Establish team-wide design governance, RFC processes, multi-agent AI orchestration, supply-chain security hygiene, and automated CI quality gates.

## 2. Prerequisites
- [Level 4 — Senior Designer](senior-designer.md) or DesignOps / Design Leadership experience.

## 3. Recommended Skills & Focus Areas

1. **Design System Governance & RFCs**
   - Establish a lightweight **RFC (Request for Comments)** process for adding, modifying, or deprecating shared components and tokens.
   - Define clear ownership between product teams (local components) and the core design system (shared primitives).

2. **AI Workflow Orchestration Across Teams**
   - Coordinate the 9-role [Agent Architecture](../agents/README.md) so Product Manager, Researcher, UX, UI, System Architect, Frontend, Accessibility, QA, and Critic agents operate from one shared source of truth.
   - Standardise [Integrations](../integrations/README.md) (Antigravity, VS Code, Chrome, Figma) and prompt templates across squads.

3. **Security, Licensing & Supply-Chain Governance**
   - Enforce [Security Policy](../SECURITY.md) and [Quality Standards — Security](../quality-standards/security.md): zero secrets in frontend bundles, untrusted external content isolation, and regular `npm audit` checks.
   - Audit third-party libraries and external AI skills via [Skills Audit](../design-resources/skills-audit.md) and [Third-Party Notices](../THIRD_PARTY_NOTICES.md) before team-wide adoption.

## 4. Practical Exercise & Expected Deliverables
- **Exercise:** Define an RFC template for proposing a new shared component and configure CI quality gates (`validate_repo.py`, `tsc --noEmit`, `npm audit`) for a squad repository.
- **Deliverables:** Governance RFC workflow + team agent-orchestration rules + third-party licence audit checklist.

## 5. Evaluation Criteria
- [ ] All squads share one single source of truth for tokens and agent global rules.
- [ ] Automated CI checks block broken links, secrets, and unverified external dependencies.

## 6. Next Learning Stage
- Contribute improvements back to Vibe Design via [CONTRIBUTING.md](../CONTRIBUTING.md).
