#!/usr/bin/env python3
"""
Vibe Design Repository Validator
Non-destructive checks for links, skill metadata, duplicates, and accidental secrets.
"""

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SKIP_DIRS = {"node_modules", ".git", ".next", "dist", "build", "__pycache__"}

REQUIRED_SKILL_SECTIONS = [
    "## Skill Name",
    "## Purpose",
    "## When to Use It",
    "## Required Inputs",
    "## Step-by-Step Instructions",
    "## Expected Outputs",
    "## Quality Checklist",
    "## Common Mistakes",
    "## Beginner Explanation",
    "## Advanced Considerations",
    "## Related Skills",
]

SECRET_PATTERNS = [
    (re.compile(r"sk-[A-Za-z0-9]{20,}"), "Possible OpenAI/API secret key"),
    (re.compile(r"ghp_[A-Za-z0-9]{20,}"), "Possible GitHub personal access token"),
    (re.compile(r"AKIA[0-9A-Z]{16}"), "Possible AWS access key ID"),
    (re.compile(r"/Users/[A-Za-z0-9._-]+/"), "Personal macOS home path"),
    (re.compile(r"C:\\\\Users\\\\[A-Za-z0-9._-]+\\\\"), "Personal Windows home path"),
]

LINK_RE = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
URL_RE = re.compile(r"https?://[^\s)>|\"]+")


def iter_files(suffixes=None):
    for path in ROOT.rglob("*"):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        if path.is_file():
            if suffixes is None or path.suffix.lower() in suffixes:
                yield path


def check_markdown_structure():
    errors = []
    for required in ["README.md", "LICENSE", "SECURITY.md", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "THIRD_PARTY_NOTICES.md"]:
        if not (ROOT / required).is_file():
            errors.append(f"Missing required root file: {required}")
    for md in iter_files({".md"}):
        text = md.read_text(encoding="utf-8", errors="replace").strip()
        if not text:
            errors.append(f"Empty Markdown file: {md.relative_to(ROOT)}")
    return errors


def check_skills():
    errors = []
    skills_dir = ROOT / "skills"
    for md in skills_dir.rglob("*.md"):
        if md.name == "README.md":
            continue
        text = md.read_text(encoding="utf-8", errors="replace")
        for section in REQUIRED_SKILL_SECTIONS:
            if section not in text:
                errors.append(f"Skill {md.relative_to(ROOT)} missing section: {section}")

    index_file = skills_dir / "index.json"
    if not index_file.is_file():
        errors.append("Missing skills/index.json")
        return errors

    try:
        data = json.loads(index_file.read_text(encoding="utf-8"))
        entries = data.get("skills", [])
    except Exception as exc:
        errors.append(f"Invalid JSON in skills/index.json: {exc}")
        return errors

    by_id = {}
    indexed_paths = set()
    for entry in entries:
        sid = entry.get("id")
        if not sid or sid in by_id:
            errors.append(f"Duplicate or missing skill id in skills/index.json: {sid}")
            continue
        by_id[sid] = entry
        rel_path = entry.get("path", "")
        indexed_paths.add(rel_path)
        if not (ROOT / rel_path).is_file():
            errors.append(f"skills/index.json path does not exist: {rel_path}")
        for agent_path in entry.get("agents", []):
            if not (ROOT / agent_path).is_file():
                errors.append(f"skills/index.json agent path missing: {agent_path}")

    actual_paths = {str(p.relative_to(ROOT)) for p in skills_dir.rglob("*.md") if p.name != "README.md"}
    for missing in sorted(actual_paths - indexed_paths):
        errors.append(f"Skill file missing from skills/index.json: {missing}")

    for sid, entry in by_id.items():
        for dep in entry.get("prerequisites", []) + entry.get("parallelWith", []):
            if dep not in by_id:
                errors.append(f"Skill {sid} references unknown dependency: {dep}")

    visiting, visited = set(), set()

    def has_cycle(node):
        if node in visiting:
            return True
        if node in visited:
            return False
        visiting.add(node)
        for dep in by_id[node].get("prerequisites", []):
            if dep in by_id and has_cycle(dep):
                return True
        visiting.remove(node)
        visited.add(node)
        return False

    for sid in by_id:
        if has_cycle(sid):
            errors.append(f"Circular prerequisite dependency detected involving: {sid}")
            break

    return errors


def check_links():
    errors = []
    for md in iter_files({".md"}):
        text = md.read_text(encoding="utf-8", errors="replace")
        # Strip fenced code blocks before checking links
        cleaned = re.sub(r"```.*?```", "", text, flags=re.DOTALL)
        for match in LINK_RE.finditer(cleaned):
            target = match.group(1).strip()
            if not target or target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            target_path = target.split("#", 1)[0]
            if not target_path:
                continue
            resolved = (md.parent / target_path).resolve()
            if not resolved.exists():
                errors.append(f"Broken internal link in {md.relative_to(ROOT)}: {target}")
    return errors


def check_duplicates():
    errors = []
    resources_dir = ROOT / "design-resources"
    for md in resources_dir.glob("*.md"):
        if md.name in {"README.md", "skills-audit.md"}:
            continue
        seen = set()
        text = md.read_text(encoding="utf-8", errors="replace")
        for url in URL_RE.findall(text):
            norm = url.rstrip("/")
            if norm in seen:
                errors.append(f"Duplicate URL in {md.relative_to(ROOT)}: {url}")
            seen.add(norm)
    return errors


def check_secrets():
    errors = []
    for path in iter_files():
        rel = str(path.relative_to(ROOT))
        if path.name == ".env" or (path.name.startswith(".env.") and path.name != ".env.example"):
            errors.append(f"Forbidden environment file present: {rel}")
            continue
        if path.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp", ".ico", ".woff2"}:
            continue
        if rel == "scripts/validation/validate_repo.py":
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        for pattern, label in SECRET_PATTERNS:
            if pattern.search(text):
                errors.append(f"{label} detected in {rel}")
    return errors


def check_em_dashes():
    errors = []
    binary_exts = {".png", ".jpg", ".jpeg", ".webp", ".ico", ".woff2", ".mp4"}
    try:
        tracked = subprocess.check_output(
            ["git", "-C", str(ROOT), "ls-files"], text=True
        ).splitlines()
        candidates = [ROOT / rel for rel in tracked]
    except Exception:
        candidates = list(iter_files())

    for path in candidates:
        if not path.is_file() or path.suffix.lower() in binary_exts:
            continue
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        for lineno, line in enumerate(text.splitlines(), start=1):
            if "\u2014" in line:
                errors.append(f"Em dash (U+2014) in {path.relative_to(ROOT)}:{lineno}")
    return errors


def main():
    parser = argparse.ArgumentParser(description="Validate Vibe Design repository")
    parser.add_argument("--checks", default="markdown,skills,links,duplicates,secrets,em_dash")
    args = parser.parse_args()
    selected = {c.strip() for c in args.checks.split(",") if c.strip()}

    check_map = {
        "markdown": check_markdown_structure,
        "skills": check_skills,
        "links": check_links,
        "duplicates": check_duplicates,
        "secrets": check_secrets,
        "em_dash": check_em_dashes,
    }

    all_errors = []
    for name in selected:
        fn = check_map.get(name)
        if not fn:
            print(f"Unknown check: {name}", file=sys.stderr)
            return 2
        errs = fn()
        if errs:
            all_errors.extend(errs)
            print(f"[FAILED] {name}: {len(errs)} issue(s)")
        else:
            print(f"[VERIFIED] {name}: passed")

    if all_errors:
        print("\nIssues found:")
        for err in all_errors:
            print(f"  - {err}")
        return 1

    print("\nAll selected repository checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
