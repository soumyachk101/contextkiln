"""
[INPUT]: Drive bin/contextkiln.mjs through a POSIX pseudo-terminal in a temporary project and home.
[OUTPUT]: Verify prompts, confirmations, installed files and cancellation behavior.
[POS]: Exercise the interactive install path documented in the README alongside the scripted CLI tests.
[PROTOCOL]: Update this header on change, then check AGENTS.md
"""
import errno
import json
import os
import pty
import select
import subprocess
import tempfile
import time
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CLI = ROOT / "bin/contextkiln.mjs"


class Terminal:
    def __init__(self, command, cwd, env):
        self.fd, slave = pty.openpty()
        try:
            self.proc = subprocess.Popen(
                command, cwd=cwd, env=env, stdin=slave, stdout=slave, stderr=slave
            )
        finally:
            os.close(slave)
        self.output = b""

    def close(self):
        if self.proc.poll() is None:
            self.proc.kill()
            self.proc.wait()
        os.close(self.fd)

    def read(self, until, timeout=8):
        deadline = time.monotonic() + timeout
        while until not in self.output:
            if not select.select([self.fd], [], [], max(0, deadline - time.monotonic()))[0]:
                raise AssertionError(self.output.decode(errors="replace"))
            try:
                block = os.read(self.fd, 65536)
            except OSError as error:
                if error.errno != errno.EIO:
                    raise
                block = b""
            if not block:
                raise AssertionError(self.output.decode(errors="replace"))
            self.output += block
        text, _, self.output = self.output.partition(until)
        return text.decode(errors="replace")

    def reply(self, until, value):
        text = self.read(until.encode())
        os.write(self.fd, value.encode() + b"\n")
        return text


class Picker(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix="contextkiln-picker-")
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.home = self.root / "home"
        self.project = self.root / "project name"
        self.home.mkdir()
        self.project.mkdir()
        self.env = {
            "PATH": os.environ["PATH"], "HOME": str(self.home),
            "XDG_CONFIG_HOME": str(self.home / ".config"), "TERM": "xterm",
            "CI": "1", "NO_COLOR": "1", "DO_NOT_TRACK": "1",
        }

    def open(self):
        terminal = Terminal(["node", str(CLI)], self.project, self.env)
        self.addCleanup(terminal.close)
        terminal.reply("Skill or kit (Enter to exit): ", "bug-repro")
        return terminal

    def choose(self, tty, targets, scope):
        tty.reply("Editors (Enter to cancel): ", targets)
        tty.reply("Scope (Enter = project, global = home, q = cancel): ", scope)

    def assert_installed(self, tty):
        # macOS can wait for the PTY reader to drain output before the CLI exits.
        tty.read(b"Open a new session in the selected editor or CLI to use the skills.")
        self.assertEqual(tty.proc.wait(timeout=8), 0)

    def assert_skill(self, root, folder):
        path = root / folder / "bug-repro" / "SKILL.md"
        assert not path.is_symlink()
        self.assertEqual(path.read_bytes(), (ROOT / "skills/bug-repro/SKILL.md").read_bytes())
        self.assertEqual(list(root.rglob("SKILL.md")).count(path), 1)

    def test_search_skill_and_choose_universal(self):
        tty = Terminal(["node", str(CLI)], self.project, self.env)
        self.addCleanup(tty.close)
        prompt = "Skill or kit (Enter to exit): "
        tty.reply(prompt, "/checkpoint")
        results = tty.reply(prompt, "backfill-replay")
        self.assertIn("backfill-replay", results)
        self.assertNotIn("keyboard-path", results)
        self.choose(tty, "universal", "")
        tty.reply("Type install to approve, or press Enter to cancel: ", "install")
        tty.read(b"Try this in chat: Use backfill-replay.")
        self.assert_installed(tty)
        path = self.project / ".agents/skills/backfill-replay/SKILL.md"
        self.assertEqual(path.read_bytes(), (ROOT / "skills/backfill-replay/SKILL.md").read_bytes())
        self.assertEqual(list(self.home.iterdir()), [])

    def test_search_number_alias_and_shared_project_path(self):
        tty = self.open()
        tty.reply("Editors (Enter to cancel): ", "/gemini")
        self.assertIn("Gemini CLI (gemini-cli)", tty.reply("Editors (Enter to cancel): ", "*"))
        self.assertIn("no wildcard", tty.reply("Editors (Enter to cancel): ", "2, gemini, codex, claude"))
        tty.reply("Scope (Enter = project, global = home, q = cancel): ", "")
        preview = tty.reply("Type install to approve, or press Enter to cancel: ", "install")
        self.assertIn("Editors: Codex, Gemini CLI", preview)
        self.assertIn("Shared skills folder", preview)
        self.assertEqual(preview.count("SKILL.md"), 2)
        self.assert_installed(tty)
        self.assert_skill(self.project, ".agents/skills")
        self.assert_skill(self.project, ".claude/skills")
        self.assertEqual(list(self.home.iterdir()), [])

    def test_global_requires_the_distinct_confirmation(self):
        tty = self.open()
        self.choose(tty, "codex, claude", "global")
        preview = tty.reply("Type install global to approve, or press Enter to cancel: ", "install")
        self.assertIn(str(self.home / ".agents/skills"), preview)
        self.assertIn(str(self.home / ".claude/skills"), preview)
        tty.read(b"Cancelled. No files were changed.")
        self.assertEqual(tty.proc.wait(timeout=8), 0)
        self.assertEqual(list(self.home.iterdir()), [])
        self.assertEqual(list(self.project.iterdir()), [])

    def test_approved_global_targets_and_shared_folder(self):
        tty = self.open()
        self.choose(tty, "codex, antigravity, antigravity-cli, opencode", "global")
        preview = tty.reply("Type install global to approve, or press Enter to cancel: ", "install global")
        self.assertIn("Editors: Antigravity, Antigravity CLI", preview)
        self.assertEqual(preview.count("SKILL.md"), 3)
        self.assert_installed(tty)
        for folder in [".agents/skills", ".gemini/config/skills", ".config/opencode/skills"]:
            self.assert_skill(self.home, folder)
        self.assertEqual(len(list(self.home.rglob("SKILL.md"))), 3)
        self.assertEqual(list(self.project.iterdir()), [])

    def test_all_global_targets_use_only_their_declared_destinations(self):
        registry = subprocess.check_output(
            ["node", "-e", "console.log(JSON.stringify(require('skills').getSupportedAgents()))"],
            cwd=ROOT, env=self.env, text=True,
        )
        paths = {
            target["id"]: Path(target["globalSkillsDir"])
            for target in json.loads(registry) if target.get("globalSkillsDir")
        }
        self.assertTrue(paths)
        for folder in paths.values():
            self.assertIn(self.home, folder.parents)
        tty = self.open()
        self.choose(tty, ",".join(paths), "global")
        tty.reply("Type install global to approve, or press Enter to cancel: ", "install global")
        self.assert_installed(tty)
        expected = {folder / "bug-repro/SKILL.md" for folder in paths.values()}
        self.assertEqual(set(self.home.rglob("SKILL.md")), expected)
        source = (ROOT / "skills/bug-repro/SKILL.md").read_bytes()
        for path in expected:
            self.assertEqual(path.read_bytes(), source)
        self.assertEqual(list(self.project.iterdir()), [])

    def test_rejects_existing_global_skill_before_writing_any_target(self):
        skill = self.home / ".claude/skills/bug-repro/SKILL.md"
        skill.parent.mkdir(parents=True)
        skill.write_text("existing\n")
        tty = self.open()
        self.choose(tty, "codex, claude", "global")
        tty.read(b"Existing skill left unchanged")
        self.assertEqual(tty.proc.wait(timeout=8), 1)
        self.assertEqual(skill.read_text(), "existing\n")
        self.assertFalse((self.home / ".agents").exists())

    def test_global_specific_path_checks_for_a_shared_copy(self):
        shared = self.home / ".agents/skills/bug-repro/SKILL.md"
        shared.parent.mkdir(parents=True)
        shared.write_text("shared\n")
        tty = self.open()
        self.choose(tty, "claude", "global")
        tty.read(b"Existing skill left unchanged")
        self.assertEqual(tty.proc.wait(timeout=8), 1)
        self.assertEqual(shared.read_text(), "shared\n")
        self.assertFalse((self.home / ".claude").exists())

    def test_rechecks_global_paths_after_approval_prompt(self):
        outside = self.root / "outside"
        outside.mkdir()
        tty = self.open()
        self.choose(tty, "codex, claude", "global")
        tty.read(b"Type install global to approve, or press Enter to cancel: ")
        (self.home / ".claude").symlink_to(outside, target_is_directory=True)
        os.write(tty.fd, b"install global\n")
        tty.read(b"non-directory global path")
        self.assertEqual(tty.proc.wait(timeout=8), 1)
        self.assertEqual(list(outside.iterdir()), [])
        self.assertFalse((self.home / ".agents").exists())

    def test_does_not_follow_global_override_outside_home(self):
        outside = self.root / "outside"
        outside.mkdir()
        self.env["CLAUDE_CONFIG_DIR"] = str(outside)
        tty = self.open()
        self.choose(tty, "codex, claude", "global")
        tty.read(b"path outside your home directory")
        self.assertEqual(tty.proc.wait(timeout=8), 1)
        self.assertEqual(list(outside.iterdir()), [])
        self.assertEqual(list(self.home.iterdir()), [])

    def test_rejects_project_only_target_in_global_scope(self):
        tty = self.open()
        self.choose(tty, "codex, eve", "global")
        tty.read(b"is project only")
        self.assertEqual(tty.proc.wait(timeout=8), 1)
        self.assertEqual(list(self.home.iterdir()), [])

    def test_control_c_at_confirmation_writes_nothing(self):
        tty = self.open()
        self.choose(tty, "codex, claude", "")
        tty.read(b"Type install to approve, or press Enter to cancel: ")
        os.write(tty.fd, b"\x03")
        tty.read(b"Cancelled.")
        self.assertEqual(tty.proc.wait(timeout=8), 130)
        self.assertEqual(list(self.project.iterdir()), [])
        self.assertEqual(list(self.home.iterdir()), [])


if __name__ == "__main__":
    unittest.main()
