# User Flow Design

## Skill Name
`user-flow-design`

## Purpose
Map step-by-step user journeys (including happy paths, empty states, errors, and cancellations) before building screens.

## When to Use It
After Product Discovery and before Wireframe Planning or Screen Generation.

## Required Inputs
- Core user tasks from Product Discovery.
- Entry points and expected outcomes.

## Step-by-Step Instructions
1. Identify the **entry point** (where the user starts).
2. Map the **happy path** (minimum steps to complete the goal).
3. Add **decision branches** and **failure/edge states** (invalid input, network error, empty data, user cancels).
4. Define the **success state** and the next logical action.
5. Draw the flow using a Mermaid flowchart.

## Expected Outputs
A Mermaid user-flow diagram plus a table of screens and required UI states.

## Quality Checklist
- [ ] Every flow has a clear start, end, and no dead-end screens.
- [ ] Error recovery and empty states are explicitly mapped.
- [ ] Steps are minimised (no unnecessary friction).

## Common Mistakes
- Mapping only the happy path and forgetting what happens when data is missing or an action fails.

## Beginner Explanation
A user flow is a map of every step a person takes to finish a task, like directions from your front door to a destination, including what to do if a road is closed.

## Advanced Considerations
Account for authentication gates, permissions/roles, multi-tab state, and asynchronous background jobs.

## Related Skills
- [Information Architecture](information-architecture.md)
- [Wireframe Planning](../wireframing/wireframe-planning.md)
