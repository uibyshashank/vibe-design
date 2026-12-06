# Workflow 2: Ecommerce Websites

**Reference Example:** [`examples/ecommerce/`](../examples/ecommerce/README.md) (*Kanso Studio*)

## 1. Project Suitability
Online storefronts, product catalogues, digital-goods shops, and cart/checkout flows.

## 2. Initial Information Required
- Product categories, pricing/currency format, and key filtering attributes.
- Checkout scope (demo cart vs real payment integration).

## 3. Discovery & Research Requirements
- Mandatory `vd-01` + `vd-03` (Competitor Analysis of storefront navigation, product cards, and cart drawers).

## 4. Recommended Skills (`skills/index.json`)
`vd-01` -> `vd-03` -> `vd-04`, `vd-05` -> `vd-06` -> `vd-07`–`vd-10` -> `vd-11` -> `vd-13`, `vd-14`, `vd-15`, `vd-16` -> `vd-18` -> `vd-19`, `vd-21` -> `vd-20` -> `vd-22`.

## 5. Recommended Agents
`Project Manager` (coordinator), `Design Researcher`, `UX Designer`, `UI Designer`, `Frontend Engineer`, `Accessibility Reviewer`, `Browser QA Engineer`, `Design Critic`.

## 6. UX & Design Deliverables
- Category/filter IA, product card aspect-ratio rules (`aspect-[4/3]` to prevent CLS), slide-over Cart Drawer flow, and checkout Loading/Error/Success/Empty states.

## 7. Development Approach
- Primary starter: `starter-kits/nextjs/` (for SEO/SSR) or `starter-kits/react-typescript/`.
- Accessible `+`/`-`/Remove quantity controls with explicit `aria-label` per product, `aria-live="polite"` toast, and focus-trapped Cart Drawer.

## 8. QA & Figma Handoff Requirements
- Verify subtotal math, empty cart state, error retry, and `375px` single-column card stacking in Chrome.
- In Figma, reconstruct slide-over Cart Drawer as a separate frame (`Open Cart State`) alongside the main storefront.

## 9. Completion Criteria
- [ ] Category filtering, cart add/update/remove, and checkout states verified in Chrome.
- [ ] Zero CLS on product cards; all icon buttons labelled; `tsc --noEmit` & build pass.

## 10. Light vs Standard Track Variations
- **Light Track:** Single-page product showcase with external checkout link; skip `vd-12`.
- **Standard Track:** Full catalogue, cart drawer, and multi-state checkout validation.
