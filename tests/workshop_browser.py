"""Optional, isolated browser checks of the real Workshop file.

Install Playwright in a test environment and run its Chromium installer first.
The Workshop itself does not need Python, Playwright, or downloaded packages.
"""
import json
import os
from pathlib import Path
import unittest

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
ENTRY = ROOT.joinpath("explorer", "index.html").as_uri()
SKILL_COUNT = len(json.loads(ROOT.joinpath("skills", "index.json").read_text())["skills"])
DEMO_SHA = "0123456789abcdef0123456789abcdef01234567"


class Workshop(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.engine = sync_playwright().start()
        cls.browser = cls.engine.chromium.launch(
            executable_path=os.environ.get("WORKSHOP_CHROMIUM")
        )

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.engine.stop()

    def setUp(self):
        self.context = self.browser.new_context(
            viewport={"width": 1280, "height": 960}, offline=True
        )
        self.addCleanup(self.context.close)
        self.page = self.context.new_page()
        self.errors = []
        self.network = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        self.context.on(
            "request",
            lambda request: self.network.append(request.url)
            if request.url.startswith(("http:", "https:"))
            else None,
        )

    def tearDown(self):
        self.assertEqual(self.errors, [])
        self.assertEqual(self.network, [])

    def open(self):
        self.page.goto(ENTRY)
        expect(self.page.get_by_role("heading", name="Browse the work")).to_be_visible()

    def test_local_file_catalog_filter_and_empty_state(self):
        self.open()
        expect(self.page.locator("#results")).to_have_text(f"{SKILL_COUNT} skills shown")
        query = self.page.get_by_role("searchbox", name="Find a skill")
        query.fill("SELECTION disappearing")
        expect(self.page.locator("#results")).to_have_text("1 skill shown")
        expect(self.page.get_by_role("heading", name="bug-repro", exact=True)).to_be_visible()
        self.page.get_by_label("Filter by kit").select_option("resilience")
        expect(self.page.get_by_role("heading", name="No matches")).to_be_visible()
        self.page.get_by_role("button", name="Clear filters").click()
        expect(query).to_be_focused()
        expect(self.page.locator("#results")).to_have_text(f"{SKILL_COUNT} skills shown")
        self.page.get_by_label("Filter by kit").select_option("resilience")
        expect(self.page.locator("#results")).to_have_text("3 skills shown")

    def test_kit_presets_replace_the_previous_selection(self):
        self.page.set_viewport_size({"width": 390, "height": 844})
        self.open()
        presets = {
            "data": ["import-preview", "backfill-replay", "data-reconcile"],
            "pipeline": ["flaky-test", "build-drift", "package-surface"],
            "web-proof": ["native-upgrade", "claim-ledger", "layered-story"],
        }
        for name, members in presets.items():
            with self.subTest(kit=name):
                self.page.get_by_label("Filter by kit").select_option(name)
                expect(self.page.locator("#results")).to_have_text("3 skills shown")
                for skill in members:
                    self.page.get_by_role("button", name="Read skill: " + skill).click()
                    dialog = self.page.get_by_role("dialog", name=skill)
                    expect(dialog.get_by_role("link", name="Open SKILL.md")).to_have_attribute(
                        "href", "../skills/" + skill + "/SKILL.md"
                    )
                    expect(dialog.get_by_role("heading", name="Example")).to_be_visible()
                    dialog.get_by_role("button", name="Close").click()
                self.page.get_by_label("Start from a field kit").select_option(name)
                self.page.get_by_role("button", name="Load kit").click()
                expect(self.page.locator("#selected-count")).to_have_text("3 selected")
                expect(self.page.get_by_role("textbox", name="Project install command")).to_have_value(
                    "npx skills@1.11.0 add ../contextkiln --skill " + " ".join(members) + " -a codex"
                )

    def test_keyboard_detail_reads_source_and_returns_focus(self):
        self.open()
        trigger = self.page.get_by_role("button", name="Read skill: bug-repro")
        trigger.focus()
        self.page.keyboard.press("Enter")
        dialog = self.page.get_by_role("dialog", name="bug-repro")
        expect(dialog).to_be_visible()
        expect(dialog.get_by_role("heading", name="Find the one action that matters")).to_be_visible()
        expect(dialog.get_by_role("link", name="Open SKILL.md")).to_have_attribute(
            "href", "../skills/bug-repro/SKILL.md"
        )
        expect(dialog.get_by_role("button", name="Close")).to_be_focused()
        dialog.get_by_role("button", name="Add to kit").press("Enter")
        expect(dialog.get_by_role("button", name="Remove from kit")).to_be_visible()
        self.page.keyboard.press("Escape")
        expect(dialog).not_to_be_visible()
        expect(trigger).to_be_focused()
        expect(self.page.locator("#selected-count")).to_have_text("1 selected")

    def test_kit_preset_custom_editor_local_default_and_pinned_commands(self):
        self.open()
        field = self.page.get_by_role("textbox", name="Project install command")
        expect(self.page.get_by_role("button", name="Copy command")).to_be_disabled()
        self.page.get_by_label("Start from a field kit").select_option("debug")
        self.page.get_by_role("button", name="Load kit").click()
        expect(self.page.locator("#selected-count")).to_have_text("3 selected")
        expect(field).to_have_value(
            "npx skills@1.11.0 add ../contextkiln --skill bug-repro test-matrix release-evidence -a codex"
        )
        self.page.get_by_role("button", name="Remove skill: release-evidence").click()
        self.page.get_by_role("button", name="Select skill: keyboard-path").click()
        self.page.get_by_label("Target editor").select_option("cursor")
        self.page.get_by_label("Install source").select_option("commit")
        sha = self.page.get_by_label("Full GitHub commit SHA")
        sha.fill("feature/unsafe")
        expect(self.page.get_by_role("button", name="Copy command")).to_be_disabled()
        expect(field).to_have_value("")
        sha.fill(DEMO_SHA)
        expect(field).to_have_value(
            "npx skills@1.11.0 add soumyachk101/contextkiln@"
            + DEMO_SHA
            + " --skill bug-repro test-matrix keyboard-path -a cursor"
        )
        self.page.get_by_label("Install source").select_option("default")
        expect(field).to_have_value(
            "npx skills@1.11.0 add soumyachk101/contextkiln --skill bug-repro test-matrix keyboard-path -a cursor"
        )
        self.page.get_by_role("button", name="Clear kit").click()
        expect(self.page.locator("#selected-count")).to_have_text("0 selected")
        expect(field).to_have_value("")
        expect(self.page.get_by_role("button", name="Copy command")).to_be_disabled()

    def test_clipboard_unavailable_falls_back_to_manual_selection(self):
        self.context.add_init_script(
            "Object.defineProperty(navigator, 'clipboard', {value: undefined})"
        )
        self.open()
        self.page.get_by_role("button", name="Select skill: keyboard-path").click()
        self.page.get_by_role("button", name="Copy command").click()
        expect(self.page.locator("#copy-status")).to_have_text(
            "Clipboard unavailable. The command is selected; copy it manually."
        )
        field = self.page.get_by_role("textbox", name="Project install command")
        expect(field).to_be_focused()
        self.assertTrue(field.evaluate("(el) => el.selectionEnd === el.value.length && el.selectionStart === 0"))

    def test_copy_control_supplies_exact_command_on_success(self):
        # Replace the API only in this test so the OS clipboard is never touched.
        self.context.add_init_script(
            """Object.defineProperty(navigator, 'clipboard', {
              value: {writeText: async (text) => {globalThis.copiedForTest = text}}
            })"""
        )
        self.open()
        self.page.get_by_role("button", name="Select skill: keyboard-path").click()
        self.page.get_by_role("button", name="Copy command").click()
        expect(self.page.locator("#copy-status")).to_have_text("Command copied.")
        self.assertEqual(
            self.page.evaluate("globalThis.copiedForTest"),
            "npx skills@1.11.0 add ../contextkiln --skill keyboard-path -a codex",
        )

    def test_narrow_layout_no_overflow_and_mobile_kit_access(self):
        for width in (320, 390, 640, 850):
            with self.subTest(width=width):
                self.page.set_viewport_size({"width": width, "height": 844})
                self.open()
                self.assertTrue(
                    self.page.evaluate("document.documentElement.scrollWidth === innerWidth")
                )
                if width < 680:
                    self.page.get_by_role("link", name="Your kit").click()
                    expect(self.page.get_by_role("heading", name="Your kit", exact=True)).to_be_in_viewport()
                self.page.get_by_role("button", name="Read skill: locale-fit").click()
                expect(self.page.get_by_role("dialog", name="locale-fit")).to_be_visible()
                self.assertTrue(
                    self.page.locator("#detail").evaluate("el => el.scrollWidth <= el.clientWidth")
                )
                self.page.get_by_role("button", name="Close").click()


if __name__ == "__main__":
    unittest.main()
