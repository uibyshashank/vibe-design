# Stage 6: Browser Validation

## 1. What Is This?
Browser validation means running your interface locally (`localhost`) in **Google Chrome** and systematically verifying both how it **looks** and how it **works**.

## 2. Visual Validation vs Functional Validation

| Type | What you are checking | Examples |
| --- | --- | --- |
| **Visual Validation** | Layout, hierarchy, alignment, typography, contrast, spacing, overflow | Does text clip at 375px? Is heading hierarchy clear? Do cards align on a grid? |
| **Functional Validation** | Real behaviour, state changes, keyboard navigation, console errors | Does the form validate invalid email? Does `Esc` close the modal? Are there red errors in Chrome DevTools Console? |

Both are required. A screen that looks clean in a screenshot can still have broken keyboard focus, silent JavaScript errors, or dead buttons.

## 3. Step-by-Step Browser Check
1. **Desktop & Mobile Viewports:** Inspect at `1440x900`, `768x1024`, and `375x812` using Chrome DevTools Device Toolbar (`Cmd + Shift + M` on Mac, `Ctrl + Shift + M` on Windows). Check for horizontal overflow.
2. **Keyboard-Only Test:** Put your mouse aside and press `Tab`, `Shift + Tab`, `Enter`, `Space`, and `Escape`. Every interactive control must be reachable and show a visible focus ring.
3. **State Walkthrough:** Trigger loading, empty, error, and success states.
4. **Console & Network Check:** Open Chrome DevTools -> **Console** and verify zero uncaught errors or failed asset requests.
5. **Contrast & Touch Targets:** Verify text contrast >= 4.5:1 (3:1 for large text) and interactive touch targets >= 44x44px on mobile.

## 4. Learn More
- Skill: [Browser QA](../skills/browser-testing/browser-qa.md)
- Prompt: [Visual QA Prompt](../prompts/visual-qa.md)
