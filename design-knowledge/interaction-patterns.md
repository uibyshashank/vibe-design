# Interaction Patterns

## 1. What Is This?
Interaction patterns define how components respond to user input across every state.

## 2. The Complete State Matrix
Every interactive view should handle all 4 system states:
- **Loading:** Show a skeleton or spinner (`aria-busy="true"`) without jumping layout.
- **Empty:** Explain what belongs here and give one clear action to get started.
- **Error:** Explain what failed in plain English and provide a "Try again" button.
- **Success:** Confirm the result clearly (toast or inline banner) and update the UI immediately.
