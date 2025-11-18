---
sidebar_position: 2
---

# Build Settings (Android / iOS)

Configure Unity build settings for React Native integration.

## Android Build Settings

1. Go to **File > Build Settings**
2. Select **Android** platform
3. Click **Switch Platform** if not already on Android
4. Configure:
   - **Scripting Backend**: IL2CPP
   - **Target API Level**: API Level 21 or higher
   - **Minimum API Level**: API Level 21
   - **Target Architectures**: ARM64 (required), ARMv7 (optional)

### Additional Android Settings

- **Compression Method**: Use LZ4 or Disabled for faster loading
- **Split Application Binary**: Disabled (recommended)
- **Export Project**: Enabled (important for React Native)

## iOS Build Settings

1. Go to **File > Build Settings**
2. Select **iOS** platform
3. Click **Switch Platform** if not already on iOS
4. Configure:
   - **Scripting Backend**: IL2CPP
   - **Target minimum iOS Version**: 11.0 or higher
   - **Architecture**: ARM64

### Additional iOS Settings

- **Requires ARKit support**: Based on your project needs
- **Camera Usage Description**: Required if using camera
- **Location Usage Description**: Required if using location services

