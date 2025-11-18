---
sidebar_position: 3
---

# Exporting Unity Build

Export your Unity project for React Native integration.

## Android Export

1. In Unity, go to **File > Build Settings**
2. Select **Android** platform
3. Click **Export** (not Build)
4. Choose export location:
   - Recommended: `your-react-native-project/android/`
5. Unity will create a `unityLibrary` folder
6. The exported folder should contain:
   - `unityLibrary/` directory with all Unity Android files
   - `build.gradle` files
   - Native libraries and resources

## iOS Export

1. In Unity, go to **File > Build Settings**
2. Select **iOS** platform
3. Click **Build** (or Build and Run)
4. Choose a build folder (e.g., `ios-build/`)
5. Unity will generate an Xcode project
6. Build the Xcode project to generate `UnityFramework.framework`
7. Copy `UnityFramework.framework` to:
   - `your-react-native-project/ios/`

## Post-Export Checklist

- [ ] Android: Verify `unityLibrary` folder is in `android/` directory
- [ ] iOS: Verify `UnityFramework.framework` is in `ios/` directory
- [ ] Check that all required native libraries are included
- [ ] Verify StreamingAssets folder is included (if used)

