# PAN Parallax 3D — Geometry in Motion

Native Android companion for PAN View Ladder. v0.1.0-alpha. The root PWA remains unchanged.

## Build / test

Install Android Studio with Android SDK 35 and JDK 17. Open this directory as an Android Studio project, or install Gradle 8.9 locally and set ANDROID_HOME to the Android SDK directory. The project uses Android Gradle Plugin 8.7.3; no Gradle wrapper is bundled in this first commit.

From this directory:
```sh
gradle :app:testDebugUnitTest :app:assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Open PAN Parallax, choose a scene and controls, then select Preview / apply live wallpaper. Android handles confirmation. Return to the default wallpaper via Android settings. The wallpaper is separate from the home app; it does not replace the launcher.

## Initial scenes

- Quantum Hallway: perspective polygon layers and moving portal.
- Fractal Temple: decorative repeated nested arches, not a measured fractal dimension.
- E8 Reactor: exact doubled-coordinate root construction (240 roots, 6720 adjacency edges), orthogonal plane rotations and a 3D-to-2D perspective projection. Not a rendering of eight spatial dimensions.
- Golden Spiral: golden-angle point distribution plus decorative logarithmic spiral arms.

Three palettes, configurable animation speed, parallax depth, 15/30/60 FPS target caps, reduced motion, touch ripples and system live-wallpaper preview. Gravity/accelerometer tilt is optional and animation stops when hidden. Actual frame rate and power use depend on the device. No internet permission, accounts, tracking or advertising.

## Evidence / limitations

Source-only initial milestone. Android build, emulator, physical device, sensor behavior and battery measurements are not yet tested. Exact geometry tests are included but must be executed. Rendering uses Android Canvas with perspective math, not OpenGL ES, physically based materials, or a production launcher. No APK is included. Theme mockups are design targets, not claims about the current output. The project makes no change to canonical PAN geometry or PWA cache paths.

## Next gates

1. Build and run unit tests; install a debug APK and verify wallpaper preview, apply, re-entry, screen-off and sensor fallback. Record screenshots and measured frame timing.
2. Improve the shared scene interface and migrate to GPU materials/geometry after profiling, preserving the exact E8 construction.
3. Add local theme presets/import/export with validation, then a separate optional HOME-role launcher with orbit/grid/blade layouts, widgets and transitions. Do not override the default launcher without user confirmation.
4. Commercial distribution and licensing require maintainer review. No monetization is implemented.

## PAN Resonance — audio-reactive alpha

Off by default. Choose Live output mix and grant audio permission in Settings, then preview/apply the wallpaper. Android's Visualizer session 0 provides low-resolution FFT; RECORD_AUDIO and MODIFY_AUDIO_SETTINGS are required ([API reference](https://developer.android.com/reference/android/media/audiofx/Visualizer)). This is not a microphone capture path. FFT data stays in memory, is not recorded or sent, and is discarded when the surface is hidden, reduced motion enabled, or the service destroyed. Unsupported capture falls back to normal ambient geometry. Explicit Demo pulse uses synthetic envelopes independently of music.

Three smoothed bands drive geometric scale, rotation, color mixing, particle brightness/size and animation rate in all four existing scenes. Tempo tracking, harmonic analysis, user-defined routing, Leech/attractor engines, true GPU 3D and HOME-role launcher are future milestones. No audio equalization of playback is applied. Device/Android restrictions may prevent capture even after granting permission. No compatibility with any particular player is claimed.

### RES-001 device acceptance
- Off / denied permission: normal wallpaper remains usable; no audio sampling.
- Demo: all four scenes react without audio permission.
- Live: compare silence and music on speaker, wired/Bluetooth output, and target players; record actual response and any privacy/system restriction. Silence and blocked output may look alike.
- Toggle reduced motion, change source, hide wallpaper, screen off, restore and revoke permission; check no crash and capture releases on hidden/destroy.
- Check 15/30/60 fps and battery impact against Off. No performance or compatibility claim until measured.

Pure JVM band tests cover signed FFT bins, DC/Nyquist exclusion, separation, smoothing and bounded demo values. Run existing Gradle commands above. This change is source-only until build and device tests pass.
