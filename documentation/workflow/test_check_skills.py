#!/usr/bin/env python3
"""Regression test for check_skills.py. Standard library only. Works on temp copies; never edits real skills.

Run from the DevForge root:  python3 -I -m unittest documentation/workflow/test_check_skills.py -v
or:                         python3 -I documentation/workflow/test_check_skills.py
"""
import importlib.util
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
spec = importlib.util.spec_from_file_location("check_skills", HERE / "check_skills.py")
cs = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cs)

SKILLS = ROOT / ".claude" / "skills"


class Base(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)

    def copy(self, name, as_name=None):
        dest = self.tmp / (as_name or name)
        shutil.copytree(SKILLS / name, dest)
        return dest

    def problems(self, skill):
        return "\n".join(cs.check_skill(skill)[0])

    def edit(self, skill, old, new, count=1):
        md = skill / "SKILL.md"
        text = md.read_text()
        self.assertIn(old, text, "mutation target missing: test is stale")
        md.write_text(text.replace(old, new, count))


class RealSkills(Base):
    def test_every_real_skill_passes(self):
        for s in sorted(p for p in SKILLS.iterdir() if p.is_dir()):
            with self.subTest(skill=s.name):
                self.assertEqual(cs.check_skill(s)[0], [])


class Mutations(Base):
    """Each mutation of a known-good skill must be caught, with the right message."""

    def test_clean_copy_passes(self):
        self.assertEqual(self.problems(self.copy("seo-optimization")), "")

    def test_missing_name(self):
        s = self.copy("seo-optimization"); self.edit(s, "name: seo-optimization\n", "")
        self.assertIn("missing 'name'", self.problems(s))

    def test_name_differs_from_folder(self):
        s = self.copy("seo-optimization"); self.edit(s, "name: seo-optimization", "name: seo-other")
        self.assertIn("does not match folder", self.problems(s))

    def test_uppercase_name(self):
        s = self.copy("seo-optimization"); self.edit(s, "name: seo-optimization", "name: SEO-Optimization")
        self.assertIn("kebab-case", self.problems(s))

    def test_angle_bracket_in_description(self):
        s = self.copy("seo-optimization"); self.edit(s, "description: ", "description: use <b> tags. ")
        self.assertIn("angle brackets", self.problems(s))

    def test_description_over_1024(self):
        s = self.copy("seo-optimization"); self.edit(s, "description: ", "description: " + "x" * 1100 + " ")
        self.assertIn("max 1024", self.problems(s))

    def test_unknown_key(self):
        s = self.copy("seo-optimization"); self.edit(s, "name: seo-optimization\n", "name: seo-optimization\nbogus-key: 1\n")
        self.assertIn("unknown frontmatter keys", self.problems(s))

    def test_no_frontmatter(self):
        s = self.copy("seo-optimization"); (s / "SKILL.md").write_text("# no frontmatter\n")
        self.assertIn("no YAML frontmatter", self.problems(s))

    def test_unclosed_frontmatter(self):
        s = self.copy("seo-optimization"); (s / "SKILL.md").write_text("---\nname: seo-optimization\n")
        self.assertIn("not closed", self.problems(s))

    def test_nested_second_skill_md(self):
        s = self.copy("seo-optimization"); (s / "references" / "SKILL.md").write_text("---\nname: x\n---\n")
        self.assertIn("nested SKILL.md", self.problems(s))

    def test_skill_md_over_100_lines(self):
        s = self.copy("seo-optimization")
        with open(s / "SKILL.md", "a") as f:
            f.write("filler\n" * 120)
        self.assertIn("lines (limit 100)", self.problems(s))

    def test_reference_over_150_lines(self):
        s = self.copy("seo-optimization")
        ref = sorted((s / "references").glob("*.md"))[0]
        with open(ref, "a") as f:
            f.write("filler\n" * 200)
        self.assertIn("lines (limit 150)", self.problems(s))

    def test_orphan_file(self):
        s = self.copy("seo-optimization"); (s / "references" / "unlinked-note.md").write_text("x\n")
        self.assertIn("orphan file", self.problems(s))

    def test_missing_referenced_file(self):
        s = self.copy("seo-optimization")
        with open(s / "SKILL.md", "a") as f:
            f.write("See references/does-not-exist.md\n")
        self.assertIn("references a missing file", self.problems(s))

    def test_todo_placeholder(self):
        s = self.copy("seo-optimization")
        with open(s / "SKILL.md", "a") as f:
            f.write("TODO finish this\n")
        self.assertIn("placeholder text", self.problems(s))

    def test_non_boolean_disable_model_invocation(self):
        s = self.copy("deployment"); self.edit(s, "disable-model-invocation: true", "disable-model-invocation: yes")
        self.assertIn("must be true or false", self.problems(s))

    def test_modified_vendored_skill_voids_exemption(self):
        s = self.copy("copywriting")
        with open(s / "SKILL.md", "a") as f:
            f.write("one extra line\n")
        self.assertIn("vendored skill was modified", self.problems(s))

    def test_unquoted_colon_in_description_is_rejected(self):
        s = self.copy("seo-optimization"); self.edit(s, "description: ", "description: Note: this breaks YAML. ")
        self.assertIn("wrap it in quotes", self.problems(s))

    def test_block_scalar_is_unsupported_not_guessed(self):
        s = self.copy("seo-optimization"); self.edit(s, "description: ", "description: >\n  ")
        self.assertIn("frontmatter:", self.problems(s))

    def test_missing_skill_md(self):
        s = self.copy("seo-optimization"); (s / "SKILL.md").unlink()
        self.assertIn("SKILL.md not found", self.problems(s))


class RealFilesUntouched(Base):
    def test_copies_do_not_alias_real_files(self):
        before = (SKILLS / "seo-optimization" / "SKILL.md").read_bytes()
        s = self.copy("seo-optimization"); self.edit(s, "name: seo-optimization", "name: changed")
        self.assertEqual((SKILLS / "seo-optimization" / "SKILL.md").read_bytes(), before)


if __name__ == "__main__":
    unittest.main(argv=[sys.argv[0], "-v"] + sys.argv[1:])
