---
sidebar_position: 2
---

# Project Folder Structure

After installation, your React Native project should have the following structure:

```
your-react-native-project/
├── android/
│   └── unityLibrary/          # Unity build for Android
├── ios/
│   └── UnityFramework.framework/  # Unity build for iOS
├── src/
│   └── components/
│       └── UnityView.tsx      # Your Unity component usage
├── package.json
└── ...
```

## Key Directories

- **android/unityLibrary**: Contains the Unity build exported for Android
- **ios/UnityFramework.framework**: Contains the Unity framework for iOS
- Unity builds should be placed in these directories after exporting from Unity

