# Implementation Plan - Fix missing :capacitor-cordova-android-plugins project error

The project is failing to sync because `app/build.gradle` unconditionally depends on `:capacitor-cordova-android-plugins`, but this project is only included in `settings.gradle` if the directory exists. In this case, the directory does not exist (likely because no Cordova plugins are used), leading to the `UnknownProjectException`.

## Proposed Changes

### [Android App Module]

#### [MODIFY] [build.gradle](file:///C:/Users/Syahmi/Documents/College/5th Term/RPL/medisight-final/medisight/android/app/build.gradle)

- Add existence checks for Capacitor-related projects and files before using them in the build script. This mirrors the logic already present in `settings.gradle`.
- Specifically, wrap `implementation project(':capacitor-cordova-android-plugins')` and `implementation project(':capacitor-android')` in checks.
- Wrap `apply from: 'capacitor.build.gradle'` in an `exists()` check to prevent sync failure if the file is missing.

## Verification Plan

### Automated Tests
- Run Gradle sync to verify that the project evaluates successfully without the "Project with path ':capacitor-cordova-android-plugins' could not be found" error.
- Command: `./gradlew help` (or just trigger sync in IDE).

### Manual Verification
- Verify that the IDE no longer shows the sync error in the Build tool window.
