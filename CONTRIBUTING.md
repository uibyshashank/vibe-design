# Contributing to Vibe Design

Welcome! Whether you are a complete beginner fixing a typo, a designer sharing a UX pattern, or an engineer improving a starter kit, your contribution helps make AI-assisted design accessible to everyone.

## Ways to Contribute

- **Documentation:** Clarify explanations, add beginner-friendly examples, or fix broken links.
- **Design Skills:** Add or refine skills in [`skills/`](skills/README.md) using the standard 11-section skill format.
- **Prompts:** Share tested, reusable prompts in [`prompts/`](prompts/README.md).
- **Design Resources:** Suggest verified tools, open-source repositories, or accessibility guides in [`design-resources/`](design-resources/README.md).
- **Starter Kits & Examples:** Improve accessibility, responsiveness, or states in [`starter-kits/`](starter-kits/README.md) or [`examples/`](examples/README.md).
- **Bug Reports & Ideas:** Open an issue using our templates in `.github/ISSUE_TEMPLATE/`.

## First-Time Contributor Guide

1. **Fork** the repository on GitHub and **clone** your fork locally.
2. Create a new branch for your change (e.g., `docs/clarify-typography-guide`).
3. Make your edits following the guidelines below.
4. Run the repository validation script before committing:
   ```bash
   python3 scripts/validation/validate_repo.py
   ```
5. If you edited a starter kit, verify it builds cleanly (`npm install && npm run build`).
6. Commit your changes and open a Pull Request using `.github/PULL_REQUEST_TEMPLATE.md`.

## Contribution Standards

- **Write in clear, friendly English:** Explain unfamiliar technical terms the first time they appear.
- **No fake completeness:** Never add empty files, placeholder claims, or unverified links.
- **Verify external resources:** Every submitted resource must include its direct URL, category, experience level, pricing/open-source status, licence (if applicable), and last-verified date. Mark anything unverified honestly.
- **Respect licences & attribution:** Do not copy third-party skills, images, fonts, or code without verifying redistribution rights. Link to original sources when redistribution is not permitted.
- **Keep secrets out:** Never commit `.env` files, API keys, personal paths, or credentials.

Thank you for helping build Vibe Design!
