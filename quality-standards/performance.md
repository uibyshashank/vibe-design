# Performance Quality Standard

- **Zero Layout Shift (CLS < 0.1):** Reserve explicit dimensions / `aspect-ratio` on images and async containers.
- **Smooth Animations:** Animate only `transform` and `opacity`; avoid heavy continuous background animations.
- **Lean Bundles:** Avoid importing huge icon or utility packs when tree-shakeable imports are available.
