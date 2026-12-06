"""Verify local PWA shell assets without external dependencies."""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class PwaPaths(unittest.TestCase):
    def test_manifest_icons(self):
        manifest = json.loads((ROOT / "manifest.webmanifest").read_text())
        for icon in manifest["icons"]:
            self.assertTrue((ROOT / icon["src"]).is_file(), icon["src"])

    def test_shell(self):
        source = (ROOT / "sw.js").read_text()
        shell = json.loads(re.search(r"const SHELL = (\[.*?\]);", source).group(1))
        for path in shell:
            self.assertTrue((ROOT / path).exists(), path)

    def test_html_links(self):
        html = (ROOT / "index.html").read_text()
        for path in re.findall(r'<link\s+rel="(?:manifest|icon|apple-touch-icon)"\s+href="([^"]+)"', html):
            self.assertTrue((ROOT / path).is_file(), path)


if __name__ == "__main__":
    unittest.main()
