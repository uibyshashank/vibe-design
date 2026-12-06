# Scripts

Non-destructive helper scripts for validating Vibe Design before committing or opening a Pull Request.

## Available Scripts

- [`validation/validate_repo.py`](validation/validate_repo.py) — Checks internal Markdown links, required root files, 11-section skill metadata, duplicate resource URLs, `.env` files, and accidental secrets or personal paths.

## Usage

```bash
python3 scripts/validation/validate_repo.py
```

Or run specific checks:

```bash
python3 scripts/validation/validate_repo.py --checks links,skills,secrets
```
