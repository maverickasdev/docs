---
sidebar_position: 2
---

# Platform-Specific Settings

Platform-specific configuration options and requirements.

## Android Settings

### Gradle Configuration

In `android/app/build.gradle`:

```gradle
android {
    defaultConfig {
        minSdkVersion 21
        targetSdkVersion 33
        // ... other config
    }
    
    packagingOptions {
        pickFirst 'lib/armeabi-v7a/libunity.so'
        pickFirst 'lib/arm64-v8a/libunity.so'
        pickFirst 'lib/x86/libunity.so'
    }
}
```

### ProGuard Rules

If using ProGuard, add to `android/app/proguard-rules.pro`:

```
-keep class com.unity3d.** { *; }
-keep class com.unity.** { *; }
-dontwarn com.unity3d.**
```

### Permissions

Required permissions in `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

## iOS Settings

### Framework Search Paths

In Xcode Build Settings:
- Add `$(SRCROOT)/UnityFramework.framework` to Framework Search Paths

### Info.plist Requirements

```xml
<key>MinimumOSVersion</key>
<string>11.0</string>
<key>NSCameraUsageDescription</key>
<string>Camera access for Unity</string>
<key>NSMicrophoneUsageDescription</key>
<string>Microphone access for Unity</string>
```

### Bitcode

- Disable Bitcode for Unity framework compatibility
- Set `ENABLE_BITCODE = NO` in Build Settings

### Architectures

- Ensure ARM64 architecture is included
- Remove simulator architectures from release builds if needed

## Common Platform Differences

| Feature | Android | iOS |
|---------|---------|-----|
| Build Location | `android/unityLibrary/` | `ios/UnityFramework.framework/` |
| StreamingAssets | `assets/StreamingAssets/` | `Data/Raw/StreamingAssets/` |
| Minimum Version | API 21 (Android 5.0) | iOS 11.0 |
| Native Libraries | `.so` files | Framework bundle |

