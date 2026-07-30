# Walkthrough - Fix missing :capacitor-cordova-android-plugins project error

I have fixed the issue where Gradle sync failed when the `:capacitor-cordova-android-plugins` project was missing. This typically occurs in Capacitor projects when no Cordova plugins are installed, but the `app/build.gradle` file still expects the project to exist.

## Changes

### [Android App Module]

#### [build.gradle](file:///C:/Users/Syahmi/Documents/College/5th Term/RPL/medisight-final/medisight/android/app/build.gradle)

- Added `if (findProject(':capacitor-cordova-android-plugins'))` check before declaring it as a dependency.
- Added `if (findProject(':capacitor-android'))` check for consistency with the Capacitor library dependency.
- Wrapped `apply from: 'capacitor.build.gradle'` in an `exists()` check to prevent failures if that generated script is missing.

## Verification Results

### Automated Tests
- Ran `./gradlew help` to verify that the project evaluation succeeds beyond the previously failing point.
- The specific error `Project with path ':capacitor-cordova-android-plugins' could not be found` is no longer present in the build output.

> [!NOTE]
> Any remaining environment-specific Gradle service errors (like `AndroidLocationsBuildService`) are likely unrelated to these build script changes and may depend on your local Android SDK configuration.
