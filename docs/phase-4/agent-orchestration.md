# Agent Orchestration (Phase 4)

The operational orchestration specification lives in [`agents/orchestration.md`](../../agents/orchestration.md).

## Key Design Decisions
1. **Single Coordinator:** `Project Manager` owns scope, track selection (Light vs Standard), and stage handoffs.
2. **Strict Ownership:** Only `Frontend Engineer` edits app code during build stages; `Accessibility Reviewer`, `Browser QA Engineer`, and `Design Critic` audit and report evidence-backed findings.
3. **Tool-Agnostic Core:** Universal skills (`skills/`) and orchestration rules (`agents/orchestration.md`) do not rely on Antigravity-only syntax. Tool-specific adapters remain isolated in `integrations/`.
4. **Zero-Fake-Evidence Rule:** Agents must label outputs `[VERIFIED]`, `[PARTIAL]`, `[BLOCKED]`, or `[NOT TESTED]` based strictly on observed checks.
