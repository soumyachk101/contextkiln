"""
[INPUT]: Loads explorer/index.html from disk through Playwright and Chromium.
[OUTPUT]: Checks filtering, keyboard access, project commands, prompts and Markdown downloads.
[POS]: Exercises the offline browser path separately from the CLI installation tests.
[PROTOCOL]: Update this header on change, then check AGENTS.md
"""
import json
import os
from pathlib import Path
import unittest
from urllib.parse import unquote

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
        expect(self.page.locator("#catalog-error")).to_be_hidden()

    def mock_clipboard(self):
        # Replace only this page's clipboard so no test writes to the OS clipboard.
        self.context.add_init_script(
            """Object.defineProperty(navigator, 'clipboard', {
              value: {writeText: async (text) => {globalThis.copiedForTest = text}}
            })"""
        )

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
                    "npx skills add ../contextkiln --skill " + " ".join(members) + " -a codex"
                )

    def test_tool_registry_and_search_preserve_explicit_selection(self):
        self.open()
        self.page.get_by_role("button", name="Select skill: bug-repro").click()
        target = self.page.get_by_label("Target editor")
        search = self.page.get_by_label("Find a tool by name or ID")
        command = self.page.get_by_label("Project install command")
        copy = self.page.get_by_role("button", name="Copy command")
        tools = self.page.evaluate("ContextKilnCatalog.agents.map(a => [a.id, a.name])")
        self.assertEqual(
            target.evaluate("el => Array.from(el.options, o => [o.value, o.text])"),
            tools,
        )
        expect(target).to_have_value("codex")
        search.fill("CoPiLot GitHub")
        expect(target).to_have_value("")
        expect(copy).to_be_disabled()
        expect(command).to_have_value("")
        target.select_option("github-copilot")
        expect(command).to_have_value("npx skills add ../contextkiln --skill bug-repro -a github-copilot")
        search.fill("no-such-target")
        expect(target).to_be_disabled()
        expect(copy).to_be_disabled()
        expect(self.page.locator("#agent-status")).to_contain_text("Copy instructions")
        search.fill("")
        expect(target).to_have_value("github-copilot")
        expect(copy).to_be_enabled()
        search.fill("gemini-cli")
        target.select_option("gemini-cli")
        expect(command).to_have_value("npx skills add ../contextkiln --skill bug-repro -a gemini-cli")
        search.fill("")
        target.select_option("universal")
        expect(self.page.locator("#agent-status")).to_contain_text(".agents/skills")
        expect(command).to_have_value("npx skills add ../contextkiln --skill bug-repro -a universal")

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
            "npx skills add ../contextkiln --skill bug-repro test-matrix release-evidence -a codex"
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
            "npx skills add soumyachk101/contextkiln@"
            + DEMO_SHA
            + " --skill bug-repro test-matrix keyboard-path -a cursor"
        )
        self.page.get_by_label("Install source").select_option("default")
        expect(field).to_have_value(
            "npx skills add soumyachk101/contextkiln --skill bug-repro test-matrix keyboard-path -a cursor"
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

    def test_copy_skill_prompt_or_full_instructions_without_installing(self):
        self.mock_clipboard()
        self.open()
        for skill in ("bug-repro", "keyboard-path"):
            with self.subTest(skill=skill):
                self.page.get_by_role("button", name="Read skill: " + skill).click()
                body = ROOT.joinpath("skills", skill, "SKILL.md").read_text().split("\n---\n", 1)[1].strip()
                prompt = next(line for line in body.splitlines() if line.startswith("Use " + skill + ". "))
                expect(self.page.get_by_label("Chat prompt")).to_have_value(prompt)
                expect(self.page.locator("#detail-body")).not_to_contain_text(prompt)
                status = self.page.locator("#prompt-status")
                expect(status).to_be_empty()
                self.page.get_by_role("button", name="Copy prompt").click()
                expect(status).to_have_text("Prompt copied.")
                self.assertEqual(self.page.evaluate("globalThis.copiedForTest"), prompt)
                self.page.get_by_role("button", name="Copy instructions").click()
                expect(status).to_have_text("Instructions copied.")
                self.assertEqual(self.page.evaluate("globalThis.copiedForTest"), body)
                self.page.get_by_role("button", name="Close").click()
        expect(self.page.locator("#selected-count")).to_have_text("0 selected")

    def test_plain_markdown_links_and_mobile_download(self):
        self.page.set_viewport_size({"width": 320, "height": 680})
        self.open()
        paths = sorted(ROOT.glob("skills/*/SKILL.md"))
        self.assertEqual(len(paths), SKILL_COUNT)
        for path in paths:
            skill = path.parent.name
            with self.subTest(skill=skill):
                self.page.get_by_role("button", name="Read skill: " + skill, exact=True).click()
                dialog = self.page.get_by_role("dialog", name=skill)
                self.assertTrue(dialog.evaluate("el => el.scrollWidth <= el.clientWidth"))
                link = dialog.get_by_role("link", name="Download .md")
                expect(link).to_have_attribute("download", skill + ".md")
                media, data = link.get_attribute("href").split(",", 1)
                self.assertEqual(media, "data:text/markdown;charset=utf-8")
                body = path.read_text(encoding="utf-8").split("\n---\n", 1)[1].strip() + "\n"
                self.assertEqual(unquote(data), body)
                if skill == "bug-repro":
                    with self.page.expect_download() as saved:
                        link.click()
                    self.assertEqual(saved.value.suggested_filename, skill + ".md")
                    self.assertEqual(saved.value.path().read_bytes(), body.encode("utf-8"))
                dialog.get_by_role("button", name="Close").click()

    def test_manual_instruction_copy_fallback_on_mobile(self):
        self.context.add_init_script("Object.defineProperty(navigator, 'clipboard', {value: undefined})")
        self.page.set_viewport_size({"width": 320, "height": 680})
        self.open()
        self.page.get_by_role("button", name="Read skill: bug-repro").click()
        self.page.get_by_role("button", name="Copy instructions").click()
        instructions = self.page.get_by_label("Full instructions")
        expect(instructions).to_be_focused()
        self.assertTrue(instructions.evaluate("el => el.selectionStart === 0 && el.selectionEnd === el.value.length"))
        self.page.get_by_role("button", name="Copy prompt").click()
        expect(instructions).to_be_hidden()
        expect(self.page.get_by_label("Chat prompt")).to_be_focused()

    def test_copy_control_supplies_exact_command_on_success(self):
        self.mock_clipboard()
        self.open()
        self.page.get_by_role("button", name="Select skill: keyboard-path").click()
        self.page.get_by_role("button", name="Copy command").click()
        expect(self.page.locator("#copy-status")).to_have_text("Command copied.")
        self.assertEqual(
            self.page.evaluate("globalThis.copiedForTest"),
            "npx skills add ../contextkiln --skill keyboard-path -a codex",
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
