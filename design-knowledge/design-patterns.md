# Design Patterns

## 1. What Is This?
Design patterns are proven, reusable solutions to common UI problems, such as navigation, search, filtering, onboarding, and confirmation dialogs.

## 2. Common Patterns & When to Use Them
- **Top Navigation vs Sidebar:** Use top navigation for 3–6 marketing or simple app links; use a collapsible sidebar for 6+ workspace sections.
- **Inline Validation:** Show form field errors directly below the input after the user leaves the field (`onBlur`) or submits, not before they finish typing.
- **Toast Notifications:** Use for brief, non-blocking confirmations ("Settings saved"). Never put critical error instructions only in a disappearing toast.
- **Confirmation Modal:** Use for irreversible actions (deleting an account or project), with a clear verb button ("Delete project") rather than "OK".
