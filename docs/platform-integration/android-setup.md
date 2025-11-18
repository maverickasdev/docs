---
sidebar_position: 1
---

# Android Setup

Complete Android integration steps for Unity in React Native.

## Updating Gradle Files

### settings.gradle

Add the Unity library to your `android/settings.gradle`:

```gradle
include ':unityLibrary'
project(':unityLibrary').projectDir = new File('unityLibrary')
```

### build.gradle (Project Level)

Ensure your project-level `android/build.gradle` includes:

```gradle
allprojects {
    repositories {
        // ... other repositories
        flatDir {
            dirs "${project(':unityLibrary').projectDir}/libs"
        }
    }
}
```

### build.gradle (App Level)

In your `android/app/build.gradle`, add:

```gradle
dependencies {
    // ... other dependencies
    implementation project(':unityLibrary')
}
```

## Adding unityLibrary

1. Place the exported `unityLibrary` folder in `android/` directory
2. Ensure `unityLibrary/build.gradle` is properly configured
3. Sync Gradle files in Android Studio

## Configuring StreamingAssets & Build Settings

### StreamingAssets Configuration

If using StreamingAssets, ensure they're in:
```
android/unityLibrary/src/main/assets/StreamingAssets/
```

### Build Settings

In `android/app/build.gradle`, configure:

```gradle
android {
    // ... other config
    packagingOptions {
        pickFirst 'lib/armeabi-v7a/libunity.so'
        pickFirst 'lib/arm64-v8a/libunity.so'
        pickFirst 'lib/x86/libunity.so'
    }
}
```

## Permissions

Add required permissions to `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<!-- Add other permissions as needed by your Unity project -->
```

