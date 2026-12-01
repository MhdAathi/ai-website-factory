#!/usr/bin/env python3
"""Validate the DevForge skills. Standard library only, Python 3.9+, no network, no installs.

Usage (from the DevForge root):
    python3 -I documentation/workflow/check_skills.py              # every skill in .claude/skills
    python3 -I documentation/workflow/check_skills.py <skill_dir>  # one or more skill folders

Exit code 0 = all pass, 1 = at least one problem, 2 = bad usage.

It reproduces the rules of Anthropic's `quick_validate` (name, description, one SKILL.md,
allowed keys) and adds the DevForge rules (Claude Code keys, size limits, references, placeholders).
The frontmatter parser is deliberately small and fails closed: any YAML construct it does not
understand is reported as an error instead of being guessed at.
"""
import hashlib
import re
import sys
from pathlib import Path

PORTABLE = {"name", "description", "license", "allowed-tools", "metadata", "compatibility"}
# Claude Code frontmatter fields (docs: code.claude.com/docs/en/skills).
CLAUDE_CODE = PORTABLE | {
    "when_to_use", "argument-hint", "arguments", "disable-model-invocation", "user-invocable",
    "disallowed-tools", "model", "effort", "context", "agent", "background", "hooks", "paths", "shell",
}
BOOL_FIELDS = {"disable-model-invocation", "user-invocable", "background"}
LIMITS = {"SKILL.md": 100, "references": 150, "assets": 60}
# Approved, pinned, unmodified vendored skills are exempt from LIMITS only. All other checks still run.
# The exemption lapses as soon as SKILL.md no longer matches its recorded SHA-256.
VENDORED = {"copywriting": "86dc0466493e8ac59ab17a8f28fd1403e2a322921ed2a8f96b2d0c442ad99d01"}
SKIP_DIRS = {"__pycache__", "node_modules"}


class FrontmatterError(Exception):
    pass


def _scalar(raw, where):
    """One YAML scalar: double-quoted, single-quoted, true/false, or a plain string."""
    raw = raw.strip()
    if raw == "":
        raise FrontmatterError(f"{where}: empty value (block scalars, lists and nested maps need a supported form)")
    if raw[0] == '"':
        if len(raw) < 2 or raw[-1] != '"' or re.search(r'(?<!\\)"', raw[1:-1]):
            raise FrontmatterError(f"{where}: unterminated or malformed double-quoted string")
        return re.sub(r'\\(["\\])', r"\1", raw[1:-1])
    if raw[0] == "'":
        if len(raw) < 2 or raw[-1] != "'" or re.search(r"(?<!')'(?!')", raw[1:-1]):
            raise FrontmatterError(f"{where}: unterminated or malformed single-quoted string")
        return raw[1:-1].replace("''", "'")
    if raw[0] in "|>[{&*!%@`-" or raw.startswith("? "):
        raise FrontmatterError(f"{where}: unsupported YAML construct starting with {raw[0]!r} (quote the value)")
    if ": " in raw or raw.endswith(":") or " #" in raw:
        raise FrontmatterError(f"{where}: plain value contains ': ' or ' #', which YAML reads as structure; wrap it in quotes")
    if raw in ("true", "false"):
        return raw == "true"
    return raw


def parse_frontmatter(text):
    """Return (dict, body_start_line_index). Raises FrontmatterError."""
    lines = text.split("\n")
    if not lines or lines[0].rstrip() != "---":
        raise FrontmatterError("no YAML frontmatter (file must start with '---')")
    try:
        end = next(i for i in range(1, len(lines)) if lines[i].rstrip() == "---")
    except StopIteration:
        raise FrontmatterError("frontmatter is not closed with '---'")
    data, current = {}, None
    for n, line in enumerate(lines[1:end], start=2):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if "\t" in line[: len(line) - len(line.lstrip())]:
            raise FrontmatterError(f"line {n}: tab indentation")
        m = re.match(r"^( *)([A-Za-z_][\w-]*):(?:[ ](.*))?$", line)
        if not m:
            raise FrontmatterError(f"line {n}: not a 'key: value' line (lists and multi-line values are unsupported)")
        indent, key, value = len(m.group(1)), m.group(2), m.group(3)
        if indent == 0:
            if key in data:
                raise FrontmatterError(f"line {n}: duplicate key {key!r}")
            if value is None or value.strip() == "":
                data[key], current = {}, key
            else:
                data[key], current = _scalar(value, f"line {n} ({key})"), None
        elif indent == 2 and current is not None and isinstance(data[current], dict):
            if value is None:
                raise FrontmatterError(f"line {n}: nested maps deeper than one level are unsupported")
            data[current][key] = _scalar(value, f"line {n} ({current}.{key})")
        else:
            raise FrontmatterError(f"line {n}: unexpected indentation")
    for k, v in data.items():
        if v == {} and k != "metadata":
            raise FrontmatterError(f"key {k!r} has no value")
    return data, end + 1


def check_skill(skill):
    """Return (problems, notes) for one skill folder."""
    problems, notes = [], []
    md = skill / "SKILL.md"
    if not md.is_file():
        return ["SKILL.md not found"], notes
    text = md.read_text(encoding="utf-8")

    extra = sorted(
        str(p.relative_to(skill)) for p in skill.rglob("SKILL.md")
        if p != md and not (set(p.relative_to(skill).parts[:-1]) & SKIP_DIRS)
        and p.relative_to(skill).parts[0] != "evals"
    )
    if extra:
        problems.append(f"nested SKILL.md files (a skill must have exactly one): {', '.join(extra)}")

    try:
        fm, _ = parse_frontmatter(text)
    except FrontmatterError as e:
        return problems + [f"frontmatter: {e}"], notes

    unknown = sorted(set(fm) - CLAUDE_CODE)
    if unknown:
        problems.append(f"unknown frontmatter keys: {unknown}")
    for key in ("name", "description"):
        if key not in fm:
            problems.append(f"missing {key!r} in frontmatter")
        elif not isinstance(fm[key], str) or not fm[key].strip():
            problems.append(f"{key!r} must be a non-empty string")

    name, desc = fm.get("name"), fm.get("description")
    if isinstance(name, str) and name.strip():
        name = name.strip()
        if not re.match(r"^[a-z0-9-]+$", name):
            problems.append(f"name {name!r} must be kebab-case (lowercase letters, digits, hyphens)")
        elif name.startswith("-") or name.endswith("-") or "--" in name:
            problems.append(f"name {name!r} cannot start or end with a hyphen or contain '--'")
        if len(name) > 64:
            problems.append(f"name is {len(name)} characters (max 64)")
        if name != skill.name:
            problems.append(f"name {name!r} does not match folder {skill.name!r}")
    if isinstance(desc, str) and desc.strip():
        desc = desc.strip()
        if "<" in desc or ">" in desc:
            problems.append("description cannot contain angle brackets")
        if len(desc) > 1024:
            problems.append(f"description is {len(desc)} characters (max 1024)")
        notes.append(f"description: {len(desc)} characters")
    comp = fm.get("compatibility")
    if comp is not None and (not isinstance(comp, str) or len(comp) > 500):
        problems.append("compatibility must be a string of at most 500 characters")
    for key in BOOL_FIELDS & set(fm):
        if not isinstance(fm[key], bool):
            problems.append(f"{key} must be true or false, got {fm[key]!r}")
    combined = sum(len(fm.get(k, "")) for k in ("description", "when_to_use") if isinstance(fm.get(k), str))
    if combined > 1536:
        problems.append(f"description + when_to_use is {combined} characters (max 1536)")

    sha = hashlib.sha256(md.read_bytes()).hexdigest()
    vendored = skill.name in VENDORED and sha == VENDORED[skill.name]
    if skill.name in VENDORED:
        if vendored:
            notes.append("vendored, pinned and unmodified: size limits exempt")
        else:
            problems.append("vendored skill was modified: size-limit exemption is void (re-pin deliberately or revert)")
    for f in sorted(p for p in skill.rglob("*") if p.is_file() and not (set(p.relative_to(skill).parts) & SKIP_DIRS)):
        rel = f.relative_to(skill)
        if rel.parts[0] == "evals":
            continue
        try:
            count = len(f.read_text(encoding="utf-8").splitlines())
        except UnicodeDecodeError:
            problems.append(f"{rel}: not UTF-8 text")
            continue
        limit = None if vendored else LIMITS.get(rel.parts[0] if len(rel.parts) > 1 else rel.name)
        if limit is not None and count > limit:
            problems.append(f"{rel}: {count} lines (limit {limit})")
        notes.append(f"{rel}: {count} lines")
        if len(rel.parts) > 1 and str(rel) not in text:
            problems.append(f"orphan file (not referenced from SKILL.md): {rel}")
    for ref in sorted(set(re.findall(r"\b((?:references|assets)/[\w.-]+)", text))):
        if not (skill / ref).exists():
            problems.append(f"SKILL.md references a missing file: {ref}")
    for bad in ("TODO", "TBD", "lorem"):
        if bad in text:
            problems.append(f"placeholder text found: {bad}")
    return problems, notes


def main(argv):
    root = Path(__file__).resolve().parents[2]
    if argv:
        skills = [Path(a).resolve() for a in argv]
    else:
        base = root / ".claude" / "skills"
        skills = sorted(p for p in base.iterdir() if p.is_dir()) if base.is_dir() else []
        if not skills:
            print(f"FAIL no skills found in {base}")
            return 1
    failed = 0
    for s in skills:
        problems, notes = check_skill(s)
        print(f"== {s.name}")
        for n in notes:
            print("  ok  ", n)
        for p in problems:
            print("  FAIL", p)
        print("  RESULT:", "PASS" if not problems else f"{len(problems)} problem(s)")
        failed += bool(problems)
    print(f"\n{len(skills) - failed}/{len(skills)} skills pass")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
