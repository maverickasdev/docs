---
sidebar_position: 2
---

# iOS Setup

Complete iOS integration steps for Unity in React Native.

## Adding UnityFramework.framework

1. Copy `UnityFramework.framework` to `ios/` directory
2. Ensure the framework is properly signed
3. Verify framework architecture matches your build target (ARM64)

## Updating Podspec & Podfile

### Podfile

Add the Unity framework to your `ios/Podfile`:

```ruby
target 'YourApp' do
  # ... other pods
  
  # Unity Framework
  pod 'UnityFramework', :path => './UnityFramework.framework'
end
```

Then run:
```bash
cd ios && pod install && cd ..
```

### Podspec (if using)

If you have a custom podspec, ensure it includes:

```ruby
s.vendored_frameworks = 'UnityFramework.framework'
```

## Xcode Configuration

### General Settings

1. Open `ios/YourApp.xcworkspace` in Xcode
2. Select your app target
3. Go to **General** tab
4. Under **Frameworks, Libraries, and Embedded Content**:
   - Add `UnityFramework.framework`
   - Set to **Embed & Sign**

### Build Settings

1. Go to **Build Settings**
2. Search for **Framework Search Paths**
3. Add: `$(SRCROOT)/UnityFramework.framework`
4. Ensure **Always Embed Swift Standard Libraries** is enabled

### Build Phases

1. Go to **Build Phases**
2. Under **Link Binary With Libraries**, verify `UnityFramework.framework` is listed
3. Under **Embed Frameworks**, ensure `UnityFramework.framework` is set to **Code Sign On Copy**

## Info.plist Requirements

Add required keys to `ios/YourApp/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>Camera access required for Unity</string>
<key>NSMicrophoneUsageDescription</key>
<string>Microphone access required for Unity</string>
<!-- Add other usage descriptions as needed -->
```

### Minimum iOS Version

Ensure `MinimumOSVersion` is set to 11.0 or higher in your Info.plist or project settings.

