---
sidebar_position: 2
---

# File Structure Overview

Complete file structure for a React Native project with Unity integration.

## Complete Project Structure

```
your-react-native-project/
├── android/
│   ├── app/
│   │   └── src/
│   │       └── main/
│   ├── unityLibrary/              # Unity Android export
│   │   ├── build.gradle
│   │   └── src/
│   │       └── main/
│   │           ├── assets/
│   │           │   └── StreamingAssets/
│   │           └── libs/
│   ├── build.gradle
│   └── settings.gradle
├── ios/
│   ├── UnityFramework.framework/  # Unity iOS framework
│   │   └── Data/
│   │       └── Raw/
│   │           └── StreamingAssets/
│   ├── Podfile
│   └── YourApp.xcworkspace
├── src/
│   └── components/
│       └── UnityView.tsx
├── package.json
└── node_modules/
    └── @azesmway/
        └── react-native-unity/
```

## Key Files and Folders

- **android/unityLibrary/**: Complete Unity Android module
- **ios/UnityFramework.framework/**: Unity iOS framework bundle
- **StreamingAssets/**: Unity assets accessible at runtime
- Native configuration files (build.gradle, Podfile) need to be updated

