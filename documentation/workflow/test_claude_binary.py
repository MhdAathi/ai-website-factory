#!/usr/bin/env python3
"""Offline tests for claude_binary.py: fake binaries in a temp folder, no Claude Code needed. Run: python3 -I documentation/workflow/test_claude_binary.py"""
import importlib.util
import os
import stat
import tempfile
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location("claude_binary", Path(__file__).with_name("claude_binary.py"))
cb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cb)


def fake(path, version_text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(f"#!/bin/sh\necho '{version_text}'\n")
    path.chmod(path.stat().st_mode | stat.S_IXUSR)
    return path


class T(unittest.TestCase):
    def setUp(self):
        self.d = Path(tempfile.mkdtemp())
        self.root = str(self.d / "extensions")

    def ext(self, ver, text=None):
        return fake(self.d / "extensions" / f"anthropic.claude-code-{ver}-darwin-arm64" / cb.EXT_BINARY, text or f"{ver} (Claude Code)")

    def res(self, **kw):
        kw.setdefault("roots", (self.root,)); kw.setdefault("env", {}); kw.setdefault("path_lookup", lambda _: None)
        return cb.resolve(**kw)

    def test_version_parse_and_compare(self):
        self.assertEqual(cb.parse_version("2.1.332 (Claude Code)"), (2, 1, 332))
        self.assertIsNone(cb.parse_version("no version"))
        self.assertLess(cb.parse_version("2.1.3"), cb.MIN_VERSION)          # not a string compare: 2.1.3 < 2.1.325
        self.assertLess((2, 1, 99), (2, 1, 325))
        self.assertGreaterEqual((2, 1, 325), cb.MIN_VERSION)
        self.assertGreater((2, 2, 0), cb.MIN_VERSION)

    def test_extension_selected_newest_first(self):
        self.ext("2.1.330"); newest = self.ext("2.1.332"); self.ext("2.1.9")  # 2.1.9 sorts last as text, first only if compared wrongly
        b, v, src = self.res()
        self.assertEqual(b, newest); self.assertEqual(v, (2, 1, 332)); self.assertIn("extension", src)

    def test_extension_preferred_over_path(self):
        ext = self.ext("2.1.332"); old = fake(self.d / "bin" / "claude", "2.1.3 (Claude Code)")
        b, _, _ = self.res(path_lookup=lambda _: str(old))
        self.assertEqual(b, ext)

    def test_explicit_path_wins_and_env_works(self):
        self.ext("2.1.332"); mine = fake(self.d / "mine" / "claude", "2.1.400 (Claude Code)")
        self.assertEqual(self.res(explicit=str(mine))[0], mine)
        self.assertEqual(self.res(env={"CLAUDE_BIN": str(mine)})[0], mine)

    def test_outdated_path_binary_rejected(self):
        old = fake(self.d / "bin" / "claude", "2.1.3 (Claude Code)")
        with self.assertRaises(cb.BinaryError) as e:
            self.res(path_lookup=lambda _: str(old))
        self.assertIn("2.1.3", str(e.exception)); self.assertIn("2.1.325", str(e.exception))

    def test_outdated_explicit_rejected_without_fallback(self):
        self.ext("2.1.332"); old = fake(self.d / "old" / "claude", "2.1.100 (Claude Code)")
        with self.assertRaises(cb.BinaryError):
            self.res(explicit=str(old))                                      # must not quietly use the good extension

    def test_outdated_extension_rejected_without_fallback(self):
        self.ext("2.1.300"); good = fake(self.d / "bin" / "claude", "2.1.332 (Claude Code)")
        with self.assertRaises(cb.BinaryError):
            self.res(path_lookup=lambda _: str(good))

    def test_missing_explicit_and_nothing_found(self):
        with self.assertRaises(cb.BinaryError):
            self.res(explicit=str(self.d / "nope"))
        with self.assertRaises(cb.BinaryError):
            self.res()

    def test_unparseable_version_rejected(self):
        bad = fake(self.d / "bin" / "claude", "hello")
        with self.assertRaises(cb.BinaryError):
            self.res(path_lookup=lambda _: str(bad))

    def test_path_used_only_when_no_extension_and_new_enough(self):
        ok = fake(self.d / "bin" / "claude", "2.1.325 (Claude Code)")
        b, _, src = self.res(path_lookup=lambda _: str(ok))
        self.assertEqual(b, ok); self.assertIn("PATH", src)


if __name__ == "__main__":
    unittest.main(verbosity=1)
