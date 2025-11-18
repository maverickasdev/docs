---
sidebar_position: 2
---

# iOS Build Issues

Common iOS build issues and their solutions.

## Issue: Framework Not Found

### Problem
Error: `UnityFramework.framework not found`

### Solution
1. Verify `UnityFramework.framework` is in `ios/` directory
2. Check Framework Search Paths in Xcode:
   - Add `$(SRCROOT)/UnityFramework.framework`
3. Ensure framework is added to "Frameworks, Libraries, and Embedded Content"
4. Set to "Embed & Sign"

## Issue: Pod Install Fails

### Problem
`pod install` fails with Unity framework errors.

### Solution
1. Clean CocoaPods cache:
   ```bash
   cd ios
   rm -rf Pods Podfile.lock
   pod cache clean --all
   pod install
   ```
2. Verify `Podfile` includes Unity framework path
3. Update CocoaPods: `sudo gem install cocoapods`

## Issue: Code Signing Errors

### Problem
Code signing fails for UnityFramework.

### Solution
1. Ensure UnityFramework is set to "Embed & Sign" in Xcode
2. Check signing certificates in Xcode project settings
3. Verify team and provisioning profiles are correct
4. Clean build folder: Product > Clean Build Folder

## Issue: Bitcode Errors

### Problem
Build fails with Bitcode-related errors.

### Solution
Disable Bitcode in Build Settings:
- Set `ENABLE_BITCODE = NO` for both app target and UnityFramework

## Issue: Architecture Mismatch

### Problem
Error about architecture compatibility.

### Solution
1. Ensure Unity build includes ARM64 architecture
2. Remove simulator architectures from release builds if needed
3. Check "Valid Architectures" in Build Settings

## Issue: Missing Info.plist Keys

### Problem
App crashes or permissions not working.

### Solution
Add required keys to `Info.plist`:
```xml
<key>NSCameraUsageDescription</key>
<string>Camera access required</string>
<key>NSMicrophoneUsageDescription</key>
<string>Microphone access required</string>
```

## Issue: Minimum iOS Version

### Problem
Error about iOS version compatibility.

### Solution
Set minimum iOS version to 11.0 or higher:
- In Xcode: Deployment Target > iOS 11.0
- In Info.plist: `MinimumOSVersion` = 11.0

