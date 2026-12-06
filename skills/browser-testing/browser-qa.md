# Browser QA

## Skill Name
`browser-qa`

## Purpose
Verify both **visual quality** and **functional behaviour** of a running web interface in Google Chrome before importing into Figma or shipping.

## When to Use It
After every meaningful frontend change and before Chrome-to-Figma capture.

## Required Inputs
- Running local server (`http://localhost:...`) or `index.html` opened in Google Chrome.

## Step-by-Step Instructions
1. **Visual Check:** Inspect at `1440px`, `768px`, and `375px`. Verify alignment, typography, spacing, contrast, image aspect ratios, and zero horizontal overflow.
2. **Functional Check:** Click every button, submit valid and invalid forms, open/close modals, and trigger loading/empty/error/success states.
3. **Keyboard Check:** Navigate the entire page using `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`.
4. **Console Check:** Open Chrome DevTools Console and verify zero uncaught errors or 404 asset failures.
5. Record findings with honest status labels (`Verified`, `Failed`, `Not Tested`).

## Expected Outputs
A completed Browser QA report listing passed checks and any defects to fix.

## Quality Checklist
- [ ] Tested at `375px`, `768px`, and `1440px` with zero horizontal overflow.
- [ ] Zero uncaught console errors in Chrome DevTools.
- [ ] All interactive states and keyboard flows verified.

## Common Mistakes
- Checking only a desktop screenshot and missing broken mobile menus or console errors.

## Beginner Explanation
Browser QA means opening your site in Chrome like a real user, clicking everything, shrinking the window to phone size, and checking for any broken parts.

## Advanced Considerations
Automate critical user journeys and responsive screenshot checks using Playwright in CI.

## Related Skills
- [Accessibility](../accessibility/accessibility.md)
- [Chrome-to-Figma Import](../figma-workflow/chrome-to-figma-import.md)
