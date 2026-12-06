# Repository Architecture

Vibe Design is structured as an open-source learning and practical design ecosystem:

```mermaid
flowchart TB
    Root[Vibe Design Root] --> Onboarding[getting-started & learning-paths]
    Root --> Process[methodology & quality-standards]
    Root --> AI[agents, skills & prompts]
    Root --> Knowledge[design-knowledge & design-resources]
    Root --> Code[starter-kits, integrations & examples]
    Root --> Ops[scripts & .github/workflows]
```

- **Onboarding (`getting-started/`, `learning-paths/`):** Welcomes Level 0–4 users without assuming prior coding or Figma knowledge.
- **Process (`methodology/`, `quality-standards/`):** Documents the 11-stage workflow and measurable quality, accessibility, and security gates.
- **AI System (`agents/`, `skills/`, `prompts/`):** Coherent multi-agent instructions, 22 foundational skills, and reusable stage prompts.
- **Reference (`design-knowledge/`, `design-resources/`):** Core UI/UX theory plus curated, licence-verified external tools and repositories.
- **Implementation (`starter-kits/`, `integrations/`, `examples/`):** Working code templates and tool setup guides.
- **Automation (`scripts/`, `.github/`):** Non-destructive validation checks for Markdown, links, skill metadata, and secrets.
