# Interaction Design

## Skill Name
`interaction-design`

## Purpose
Design clear, predictable interactive states and feedback loops so users always know what happened and what to do next.

## When to Use It
Whenever designing forms, buttons, modals, filters, async actions, or multi-step flows.

## Required Inputs
- User Flow and Component Architecture.

## Step-by-Step Instructions
1. Define all interactive states for every control: `default`, `hover`, `focus-visible`, `active`, `disabled`.
2. Implement all 4 data/system states for every view:
   - **Loading:** Clear spinner or skeleton without layout jump.
   - **Empty:** Helpful explanation + primary action to add first item.
   - **Error:** Plain-English reason + retry or recovery action.
   - **Success:** Clear confirmation (inline message or accessible toast).
3. Keep destructive actions safe (confirmation dialog or undo option).

## Expected Outputs
Interactive components with complete state coverage and keyboard support.

## Quality Checklist
- [ ] Every async action shows loading feedback and handles failure gracefully.
- [ ] Empty states guide the user rather than showing a blank white box.
- [ ] Users can cancel or undo destructive actions.

## Common Mistakes
- Leaving buttons clickable with no feedback while a request is in flight, causing duplicate submissions.

## Beginner Explanation
Interaction Design is how a product talks back to the user, showing a spinner while saving, a green check when done, or a helpful tip if something goes wrong.

## Advanced Considerations
Use optimistic UI updates carefully with automatic rollback on server error, and announce async status changes via `aria-live="polite"`.

## Related Skills
- [Microinteractions](microinteractions.md)
- [Frontend UI Development](../frontend-development/frontend-ui-development.md)
