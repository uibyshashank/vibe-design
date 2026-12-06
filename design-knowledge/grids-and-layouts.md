# Grids and Layouts

## 1. What Is This?
Grids and layouts structure where content sits on the screen and how it rearranges across device sizes.

## 2. Practical Rules
- **Container Max-Width:** Cap main content around `1200px`–`1280px` with `16px`–`32px` horizontal padding so content never touches screen edges.
- **Flexbox (1D):** Best for rows and columns like navigation bars, button groups, and card headers.
- **CSS Grid (2D):** Best for card grids (`grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`) and dashboard layouts.
- **Figma Capture Tip:** Clean Flexbox and CSS Grid layouts convert far more accurately in HTML-to-Figma tools than absolute positioning or negative margins.
