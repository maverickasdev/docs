---
sidebar_position: 2
---

# Unity Artifacts

Unity artifacts must be added before building the React Native app.

## Locations (in React Native app)

### Android

- `unity/android/unityLibrary-release.aar`

> The filename of the AAR can be edited in `build.gradle` located in the same directory, to switch between `debug` and `release` variants of your Unity artifact.

### iOS

- `unity/ios/UnityFramework.xcframework/ios-arm64/UnityFramework.framework` (Device SDK)
- `unity/ios/UnityFramework.xcframework/ios-x86_64-simulator/UnityFramework.framework` (Simulator SDK)

## Building Unity Artifacts

### Android (Android Studio)

1. Export an Android project from Unity to somewhere on your computer.

2. Open the generated project in Android Studio.

3. Go to _Build Variants_ and change _Active Build Variant_ to _Release_:

   - ![Select Build Variant](/img/assets/android-studio1.png)
   - ![Active Build Variant](/img/assets/android-studio2.png)

4. Press _Execute Gradle Task_ in the _Gradle_ panel. Type in `gradle build` and execute.

   - ![Execute Gradle Task](/img/assets/android-studio3.png)

5. Find `unityLibrary-release.aar` at `unityLibrary/build/outputs/aar/unityLibrary-release.aar`.

6. Copy this file into the React Native project.
   - `unity/android/unityLibrary-release.aar`

### iOS (Xcode)

1. Export an iOS project from Unity to somewhere on your computer.

2. Open the generated project in Xcode.

3. Go to _Edit Scheme_ and change _Build Configuration_ to _Release_:

   - ![Edit Scheme](/img/assets/xcode1.png)
   - ![Release configuration](/img/assets/xcode2.png)

4. Build the project:

   - <kbd>⌘</kbd> + <kbd>B</kbd>

5. Find the resulting framework by right-clicking _UnityFramework_ in the project explorer and _Show in Finder_:

   - ![Show in Finder](/img/assets/xcode3.png)
   - ![UnityFramework](/img/assets/xcode4.png)

6. Copy this framework into the React Native project.

   - `unity/ios/UnityFramework.xcframework/ios-arm64/UnityFramework.framework`

7. Repeat steps 1 to 6 for iOS Simulator if necessary.
   - Make sure to select _Simulator SDK_ in Unity player settings before exporting.

