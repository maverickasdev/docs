---
sidebar_position: 1
---

# Android Build Issues

Common Android build issues and their solutions.

## Issue: Gradle Sync Fails

### Problem
Gradle sync fails with errors related to `unityLibrary`.

### Solution
1. Verify `unityLibrary` folder is in `android/` directory
2. Check `settings.gradle` includes:
   ```gradle
   include ':unityLibrary'
   project(':unityLibrary').projectDir = new File('unityLibrary')
   ```
3. Clean and rebuild:
   ```bash
   cd android && ./gradlew clean && cd ..
   ```

## Issue: Native Library Not Found

### Problem
Error: `java.lang.UnsatisfiedLinkError: dlopen failed: library "libunity.so" not found`

### Solution
1. Verify native libraries are in `unityLibrary/libs/`:
   - `armeabi-v7a/libunity.so`
   - `arm64-v8a/libunity.so`
2. Check `build.gradle` includes the library:
   ```gradle
   implementation project(':unityLibrary')
   ```

## Issue: Duplicate Class Errors

### Problem
Build fails with duplicate class definitions.

### Solution
Add to `android/app/build.gradle`:
```gradle
android {
    packagingOptions {
        pickFirst 'lib/armeabi-v7a/libunity.so'
        pickFirst 'lib/arm64-v8a/libunity.so'
    }
}
```

## Issue: MinSdkVersion Mismatch

### Problem
Error about minimum SDK version.

### Solution
Ensure `minSdkVersion` is at least 21 in `android/app/build.gradle`:
```gradle
android {
    defaultConfig {
        minSdkVersion 21
    }
}
```

## Issue: ProGuard Errors

### Problem
ProGuard removes required Unity classes.

### Solution
Add to `android/app/proguard-rules.pro`:
```
-keep class com.unity3d.** { *; }
-keep class com.unity.** { *; }
-dontwarn com.unity3d.**
```

## Issue: Build Size Too Large

### Problem
APK size is very large.

### Solution
1. Enable ProGuard/R8
2. Use APK Split for architectures
3. Optimize Unity build settings
4. Remove unused assets from Unity project

