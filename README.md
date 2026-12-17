# Pan-ladder--android

PAN View Ladder installable PWA: see [INSTALL.md](INSTALL.md).

## PAN Parallax 3D (native companion)

An independent Android live wallpaper prototype with four procedural scenes and a shared settings screen. See [build and testing instructions](parallax-native/README.md). This companion does not change the PWA or replace the Android launcher.

## Geometry lab

[RGGE rotation cycle](geometry/rotation-cycle.html) — experimental 8D rotation diagnostic with 2D projection. See [integration ledger](INTEGRATION_LEDGER.md) for scope, provenance and tests.

The rotation lab uses the [bounded geometry frame v1](geometry/frame-v1.js): original coordinates and projection are separate. Run `node tests/frame_v1_test.cjs` and `node tests/rotation_cycle_test.cjs`.

## PAN MixLab

[Open MixLab](mixlab/index.html) — offline research module composer with 71 curated families, search, maturity filters, four presets, local selection persistence, configuration JSON import/export, compatibility review gates and copyable research briefs. Run `node tests/mixlab_test.cjs`. No automatic experiment execution or certification.
