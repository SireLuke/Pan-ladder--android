"""Optional real Chromium PWA smoke test; requires Playwright (Python).
Run: python tests/e8_browser_test.py --chromium /path/to/chromium
Optional --baseline PATH tests migration from an old local checkout.
"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import tempfile
from threading import Thread

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


def await_cache(page, version_prefix):
    page.wait_for_function(
        """async prefix => !!navigator.serviceWorker.controller &&
          (await caches.keys()).some(k => k.startsWith(prefix))""",
        arg=version_prefix,
    )


def exercise(page, base, screenshot=None):
    page.locator('a[href="geometry/e8-roots.html"]').click()
    expect(page.locator("#root-count")).to_have_text("240")
    expect(page.locator("#edge-count")).to_have_text("6,720")
    expect(page.locator("#degree")).to_have_text("56")
    expect(page.locator("#result")).to_contain_text("Full graph antipodal pairs: 120")
    expect(page.locator("#result")).to_contain_text("Drawn edges: 6,720")
    assert page.locator("#plot").evaluate(
        """c => c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x!==0)"""
    )
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if screenshot:
        page.screenshot(path=str(screenshot), full_page=True)
    page.select_option("#family", "integer")
    expect(page.locator("#result")).to_contain_text("Selected roots: 112")
    expect(page.locator("#result")).to_contain_text("Selected graph edges: 1,344")
    page.uncheck("#edges")
    expect(page.locator("#result")).to_contain_text("Drawn edges: 0")
    page.select_option("#family", "half-integer")
    expect(page.locator("#result")).to_contain_text("Selected roots: 128")
    expect(page.locator("#result")).to_contain_text("Selected graph edges: 1,792")
    page.select_option("#projection", "coordinate")
    expect(page.locator("#axes")).to_be_visible()
    page.select_option("#axis-x", "1")
    assert page.input_value("#axis-x") != page.input_value("#axis-y")
    page.check("#edges")
    expect(page.locator("#result")).to_contain_text("Drawn edges: 1,792")
    page.get_by_role("link", name="← View Ladder").click()
    assert page.url == base + "index.html"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    parser.add_argument("--baseline", type=Path)
    parser.add_argument("--screenshot-dir", type=Path)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
        mount = Path(temp) / "ladder"
        mount.symlink_to(ROOT, target_is_directory=True)
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=temp))
        Thread(target=server.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{server.server_port}/ladder/"
        browser = pw.chromium.launch(executable_path=args.chromium, headless=True)
        try:
            for label, viewport in [("mobile", {"width":390,"height":844}),
                                    ("desktop", {"width":1280,"height":900})]:
                context = browser.new_context(viewport=viewport, is_mobile=label=="mobile",
                                              has_touch=label=="mobile")
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(base+"index.html")
                await_cache(page,"pan-ladder-v0.3.4-e8-roots")
                screenshot = None
                if args.screenshot_dir:
                    args.screenshot_dir.mkdir(parents=True, exist_ok=True)
                    screenshot = args.screenshot_dir / (label+".png")
                exercise(page,base,screenshot)
                context.set_offline(True)
                page.reload()
                exercise(page,base)
                # Existing geometry and MixLab links still load from the offline cache.
                page.locator('a[href="geometry/rotation-cycle.html"]').click()
                expect(page.locator("#result")).to_contain_text("PASS")
                page.goto(base+"index.html")
                page.locator('a[href="mixlab/index.html"]').click()
                expect(page.get_by_role("heading",name="PAN MixLab")).to_be_visible()
                assert not errors, errors
                context.close()
                print(f"PASS {label}: navigation, filters, axes, edge toggle, canvas, offline reload, existing lab/MixLab")
            if args.baseline:
                mount.unlink()
                mount.symlink_to(args.baseline.resolve(), target_is_directory=True)
                context = browser.new_context(viewport={"width":390,"height":844})
                page = context.new_page()
                page.goto(base+"index.html")
                await_cache(page,"pan-ladder-v0.3.3-mixlab")
                mount.unlink()
                mount.symlink_to(ROOT, target_is_directory=True)
                page.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
                await_cache(page,"pan-ladder-v0.3.4-e8-roots")
                page.wait_for_function("async () => !(await caches.keys()).includes('pan-ladder-v0.3.3-mixlab')")
                page.reload()
                context.set_offline(True)
                exercise(page,base)
                context.close()
                print("PASS existing v0.3.3 cache upgrade to v0.3.4 and offline E8 navigation")
        finally:
            browser.close()
            server.shutdown()


if __name__ == "__main__":
    main()
