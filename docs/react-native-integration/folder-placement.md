---
sidebar_position: 1
---

# Folder Placement for Unity Builds

Proper placement of Unity builds is crucial for React Native integration.

## Android Unity Build Placement

Place the exported Unity Android build in:

```
your-react-native-project/
└── android/
    └── unityLibrary/    # Unity Android export goes here
```

The `unityLibrary` folder should be at the same level as your `app` folder in the Android project.

## iOS Unity Build Placement

Place the Unity framework in:

```
your-react-native-project/
└── ios/
    └── UnityFramework.framework/    # Unity iOS framework goes here
```

The framework should be directly in the `ios/` directory.

## StreamingAssets

If your Unity project uses StreamingAssets:

### Android
Place StreamingAssets in:
```
android/unityLibrary/src/main/assets/
└── StreamingAssets/
```

### iOS
Place StreamingAssets in:
```
ios/UnityFramework.framework/
└── Data/
    └── Raw/
        └── StreamingAssets/
```

