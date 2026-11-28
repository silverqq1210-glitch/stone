import json
import tempfile
import unittest
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "cli"))
import agentrules  # noqa: E402


class TestAgentRulesCLI(unittest.TestCase):
    def test_build_files_generates_all_five_targets(self):
        files = agentrules.build_files(
            name="demo-saas",
            stack="nextjs",
            lang="zh",
            mcps=["filesystem", "github", "postgres"],
        )
        expected_keys = {
            "CLAUDE.md",
            "AGENTS.md",
            ".cursor/rules/project.mdc",
            ".github/copilot-instructions.md",
            "mcp.json",
        }
        self.assertEqual(set(files.keys()), expected_keys)
        self.assertIn("demo-saas", files["CLAUDE.md"])
        self.assertIn("Simplified Chinese", files["AGENTS.md"])
        parsed_mcp = json.loads(files["mcp.json"])
        self.assertEqual(set(parsed_mcp["mcpServers"].keys()), {"filesystem", "github", "postgres"})

    def test_write_outputs_creates_nested_directories(self):
        files = agentrules.build_files("api-core", "python-fastapi", "en", ["fetch"])
        with tempfile.TemporaryDirectory() as tmp:
            out_dir = Path(tmp)
            written = agentrules.write_outputs(out_dir, files)
            self.assertEqual(len(written), 5)
            self.assertTrue((out_dir / ".cursor/rules/project.mdc").exists())
            self.assertTrue((out_dir / ".github/copilot-instructions.md").exists())
            self.assertIn("pytest -q", (out_dir / "CLAUDE.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
