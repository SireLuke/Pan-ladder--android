# Pan-ladder--android

PAN View Ladder installable PWA: see [INSTALL.md](INSTALL.md).

## PAN Parallax 3D (native companion)

An independent Android live wallpaper prototype with four procedural scenes and a shared settings screen. See [build and testing instructions](parallax-native/README.md). This companion does not change the PWA or replace the Android launcher.

## Geometry lab

[RGGE rotation cycle](geometry/rotation-cycle.html) — experimental 8D rotation diagnostic with 2D projection. See [integration ledger](INTEGRATION_LEDGER.md) for scope, provenance and tests.

The rotation lab uses the [bounded geometry frame v1](geometry/frame-v1.js): original coordinates and projection are separate. Run `node tests/frame_v1_test.cjs` and `node tests/rotation_cycle_test.cjs`.

[E₈ root graph](geometry/e8-roots.html) — exact 240-root, 6,720-edge graph with selectable orthonormal projections, induced root-family subgraphs and edge visibility. It reuses the same bounded frame; projected overlaps are expected. No external runtime or network needed after the PWA shell is cached.

Run `node tests/e8_roots_test.cjs`, `node tests/e8_ui_test.cjs`, and `python tests/test_pwa_paths.py`. To replay upstream parity, supply the pinned RGGE-001 source to `python tests/e8_upstream_parity.py /path/to/rgge.py`. An optional real-browser smoke test (Python Playwright and a working Chromium installation required) is `python tests/e8_browser_test.py --chromium /path/to/chromium`; pass `--baseline /path/to/old-checkout` to test the previous cache version.


## PAN MixLab

[Open MixLab](mixlab/index.html) — offline research module composer with 71 curated families, search, maturity filters, four presets, local selection persistence, configuration JSON import/export, compatibility review gates and copyable research briefs. Run `node tests/mixlab_test.cjs`. No automatic experiment execution or certification.

## Automated geometry regression

The [geometry workflow](.github/workflows/geometry.yml) runs numerical, DOM-double, pinned upstream parity and Chromium offline smoke tests on PRs and main pushes. Hosted results must be checked separately; this is not Android device certification.
