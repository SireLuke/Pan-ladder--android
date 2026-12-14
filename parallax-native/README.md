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
