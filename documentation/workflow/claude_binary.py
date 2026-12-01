"""Pick the Claude Code binary for the live tests, and refuse one that is too old. Standard library only.

Order (no silent fallback; the chosen source is always printed):
  1. an explicit path (command-line argument, then the CLAUDE_BIN environment variable)
  2. the newest Claude Code VS Code extension binary
  3. `claude` on PATH, only when no extension binary exists
Whatever is chosen must report a version of MIN_VERSION or newer, otherwise resolve() raises BinaryError.
The global npm `claude` on some Macs is years old (2.1.3 was seen); it returns 404 model errors and ignores plugin hooks.
"""
import os
import re
import shutil
import subprocess
from pathlib import Path

MIN_VERSION = (2, 1, 325)
EXT_ROOTS = ("~/.vscode/extensions", "~/.vscode-insiders/extensions")
EXT_BINARY = "resources/native-binary/claude"


class BinaryError(Exception):
    pass


def parse_version(text):
    m = re.search(r"(\d+)\.(\d+)\.(\d+)", text or "")
    return tuple(int(x) for x in m.groups()) if m else None


def fmt(v):
    return ".".join(map(str, v))


def get_version(binary):
    try:
        out = subprocess.run([str(binary), "--version"], capture_output=True, text=True, timeout=30, stdin=subprocess.DEVNULL)
    except (OSError, subprocess.SubprocessError) as e:
        raise BinaryError(f"cannot run {binary} --version: {e}")
    v = parse_version(out.stdout + out.stderr)
    if v is None:
        raise BinaryError(f"{binary} --version printed no version: {(out.stdout + out.stderr).strip()[:100]!r}")
    return v


def extension_binaries(roots=EXT_ROOTS):
    """Extension binaries, newest first (by the version in the folder name)."""
    found = []
    for root in roots:
        for d in Path(root).expanduser().glob("anthropic.claude-code-*"):
            v = parse_version(d.name)
            b = d / EXT_BINARY
            if v and b.is_file() and os.access(b, os.X_OK):
                found.append((v, b))
    return [b for _, b in sorted(found, reverse=True)]


def resolve(explicit=None, env=None, roots=EXT_ROOTS, path_lookup=shutil.which, minimum=MIN_VERSION):
    """Return (binary, version, source). Raise BinaryError with a clear message when none is acceptable."""
    explicit = explicit or (env if env is not None else os.environ).get("CLAUDE_BIN")
    if explicit:
        b, source = Path(explicit).expanduser(), "explicit path"
        if not b.is_file():
            raise BinaryError(f"configured binary does not exist: {b}")
    else:
        ext = extension_binaries(roots)
        if ext:
            b, source = ext[0], "VS Code extension (newest)"
        else:
            found = path_lookup("claude")
            if not found:
                raise BinaryError("no Claude Code binary found: no VS Code extension, nothing on PATH. Pass its path as an argument or set CLAUDE_BIN")
            b, source = Path(found), "PATH (no extension binary found)"
    v = get_version(b)
    if v < minimum:
        raise BinaryError(f"{b} is version {fmt(v)} ({source}); the live tests need {fmt(minimum)} or newer. "
                          "Pass a newer binary as an argument or set CLAUDE_BIN. Not falling back to anything else.")
    return b, v, source
