---
sidebar_position: 1
---

# Preparing the Unity Project

Before exporting your Unity project for React Native integration, you need to prepare it properly.

## Unity Version

Ensure you're using Unity 2020.3 LTS or later. This is required for proper React Native integration.

## Project Settings

1. Open your Unity project
2. Go to **Edit > Project Settings**
3. Configure the following:

### Player Settings
- Set appropriate **Company Name** and **Product Name**
- Configure **Bundle Identifier** (for iOS) and **Package Name** (for Android)
- Set minimum API levels:
  - Android: API Level 21 (Android 5.0) or higher
  - iOS: iOS 11.0 or higher

### Graphics Settings
- Configure graphics API settings based on your target platforms
- Set appropriate quality settings

## Scripting Backend

- Use **IL2CPP** for both Android and iOS builds
- This ensures better performance and compatibility

