#!/usr/bin/env python3
"""Tests for changelog_findings() in progress-update/scripts/progress_preflight.py.

Run: python -I -X utf8 .claude/skills/progress-update/tests/test_changelog.py
Standard library only.
"""
import sys
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"
sys.path.insert(0, str(SCRIPTS))
sys.dont_write_bytecode = True
import progress_preflight as pp  # noqa: E402

HEAD = "# Changelog\n\n"


def section(name, bullets):
    return f"## [{name}]\n\n### Changed\n\n" + "".join(f"{b}\n" for b in bullets) + "\n"


class Changelog(unittest.TestCase):
    def test_lean_changelog_has_no_finding(self):
        text = HEAD + section("Unreleased", [
            "- Specification rev 0.81 (2026-11-21): P2-016, DEC-040; see the change-note.",
            "- Specification rev 0.82 (2026-11-22): OPEN-012; see the change-note."])
        self.assertEqual(pp.changelog_findings(text), [])

    def test_long_section(self):
        many = [f"- Change {i}" for i in range(pp.LONG_CHANGELOG + 1)]
        text = HEAD + section("Unreleased", []) + section("Rev A] - 2026-12-05", many)
        rows = pp.changelog_findings(text)
        self.assertEqual(len(rows), 1)
        severity, check, item, detail = rows[0]
        self.assertEqual((severity, check), ("INFO", "long_changelog"))
        self.assertIn("Rev A", item)
        self.assertIn(f"{pp.LONG_CHANGELOG + 1} bullets", detail)

    def test_repeated_revision(self):
        text = HEAD + section("Unreleased", [
            "- Specification rev 0.90: added DEC-050.",
            "- Spec rev 0.90 also synced the power budget.",
            "  - nested detail on rev 0.90 is not a second line",
            "- Specification rev 0.91: see the change-note."])
        rows = pp.changelog_findings(text)
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0][1], "long_changelog")
        self.assertIn("0.90", rows[0][3])
        self.assertNotIn("0.91", rows[0][3])

    def test_no_sections(self):
        self.assertEqual(pp.changelog_findings("# Changelog\n\nNothing yet.\n"), [])


if __name__ == "__main__":
    unittest.main()
