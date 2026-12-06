# Component Architecture

## Skill Name
`component-architecture`

## Purpose
Design modular, reusable UI components with clear props, variants, and accessibility built in.

## When to Use It
When building or refactoring UI elements that appear in multiple places (buttons, inputs, cards, modals, toasts).

## Required Inputs
- Design tokens and list of required UI states.

## Step-by-Step Instructions
1. Identify repeated UI patterns and give each a clear, singular name (`Button`, `TextField`, `Modal`, `Toast`).
2. Define minimal, explicit props (`variant`, `size`, `disabled`, `loading`, `error`).
3. Keep components single-purpose; compose complex widgets from smaller primitives.
4. Ensure every interactive component forwards `aria-*` attributes, keyboard handlers, and visible focus styles.

## Expected Outputs
Reusable component files with typed props (TypeScript) and documented variants.

## Quality Checklist
- [ ] No duplicated component markup across pages.
- [ ] All states (default, hover, focus-visible, disabled, loading, error) are supported.
- [ ] Component names match between code and Figma.

## Common Mistakes
- Creating one giant component with 25 boolean flags instead of clean composition.

## Beginner Explanation
Component Architecture is like building with LEGO bricks: you design sturdy, reusable pieces once and combine them to build whole screens.

## Advanced Considerations
Follow headless primitive patterns (such as Radix UI) for complex widgets like dialogs, menus, and comboboxes.

### Component Contract Checklist (For Senior Designers & Engineers)
- **API & Variants:** Explicit TypeScript props, allowed variants/sizes, and sensible defaults.
- **Token Bindings:** Exact semantic tokens consumed (surface, text, border, focus ring).
- **States:** Default, hover, focus-visible, active, disabled, loading, error.
- **Accessibility Contract:** Required ARIA roles/attributes, keyboard map (`Tab`, `Enter`, `Escape`, Arrow keys), and focus restoration rule.

## Related Skills
- [Design Systems](../design-systems/design-systems.md)
- [Frontend UI Development](../frontend-development/frontend-ui-development.md)
