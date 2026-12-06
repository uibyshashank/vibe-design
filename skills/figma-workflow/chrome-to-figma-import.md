# Chrome-to-Figma Import

## Skill Name
`chrome-to-figma-import`

## Purpose
Capture a browser-validated web interface from Google Chrome into Figma cleanly, with realistic expectations about conversion limits and post-import cleanup.

## When to Use It
After Browser QA passes, when you want to refine layouts, build Figma components, or prepare stakeholder presentations and handoff specs.

## Required Inputs
- A clean, running web page in Google Chrome (e.g., `localhost`).
- A Figma file and an HTML-to-Figma tool (such as `html.to.design` by divriots).

## Step-by-Step Instructions
1. **Prepare Chrome:** Close dev banners/overlays, ensure fonts and images have loaded, and set the page to the exact state you want to capture.
2. **Capture Standard Viewports:** Capture at `1440px` (Desktop), `768px` (Tablet), and `375px` (Mobile). For `localhost`, use the browser extension directly on the open tab.
3. **Import into Figma:** Place raw captures on a dedicated `01 - Imported Captures` page.
4. **Clean Up & Refine:** Duplicate captures to `02 - Refined Designs`, flatten unnecessary wrapper frames, map text to Figma Text Styles, map colours to Figma Variables, and convert repeated UI into Figma Components.

## Expected Outputs
A clean, organised Figma file with Desktop, Tablet, and Mobile frames ready for refinement.

## Quality Checklist
- [ ] Imported frames match live browser proportions at `1440px`, `768px`, and `375px`.
- [ ] Text layers are editable and fonts loaded properly.
- [ ] Repeated elements are converted into proper Figma Components (not left as raw nested divs).

## Common Mistakes
- Expecting an HTML-to-Figma plugin to automatically create Figma Component Variants or map CSS variables without manual cleanup.

## Beginner Explanation
Chrome-to-Figma Import takes a "smart snapshot" of your live website and turns it into editable boxes and text inside Figma so you can polish it visually.

## Advanced Considerations
Capture key interactive states (error state, open modal, empty state) separately so engineers and stakeholders see every state in Figma.

## Related Skills
- [Browser QA](../browser-testing/browser-qa.md)
- [Design Review](../design-review/design-review.md)
