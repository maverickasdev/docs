---
sidebar_position: 3
---

# Performance Notes

Performance optimization tips and considerations for Unity in React Native.

## Memory Management

### Unload When Not Needed

Always unload Unity when navigating away:

```tsx
import { useEffect } from 'react';
import { UnityModule } from '@azesmway/react-native-unity';

useEffect(() => {
  return () => {
    UnityModule.unload();
  };
}, []);
```

### Lifecycle Management

Pause Unity when app goes to background:

```tsx
import { AppState } from 'react-native';

AppState.addEventListener('change', (nextAppState) => {
  if (nextAppState === 'background') {
    UnityModule.pause();
  } else if (nextAppState === 'active') {
    UnityModule.resume();
  }
});
```

## Build Size Optimization

### Unity Build Settings

- Use **IL2CPP** scripting backend
- Enable **Strip Engine Code** in Player Settings
- Remove unused Unity modules
- Compress textures appropriately
- Use asset bundles for large assets

### Android Optimization

- Use **APK Split** for different architectures if needed
- Enable **ProGuard** to reduce APK size
- Use **App Bundle** format for Play Store

### iOS Optimization

- Remove simulator architectures from release builds
- Use **Asset Catalogs** for images
- Enable **App Thinning**

## Rendering Performance

### Frame Rate

- Target 60 FPS for smooth gameplay
- Adjust Unity quality settings based on device capabilities
- Use Unity's quality settings API to adjust at runtime

### Battery Optimization

- Reduce frame rate when app is in background
- Pause Unity during inactive periods
- Optimize Unity scripts and reduce draw calls

## Communication Performance

### Message Frequency

- Limit message frequency between RN and Unity
- Batch multiple updates into single messages
- Use JSON for complex data structures

### Data Size

- Keep message payloads small
- Compress large data before sending
- Use streaming for large assets

## Best Practices

1. **Lazy Loading**: Load Unity only when needed
2. **Memory Monitoring**: Monitor memory usage on both platforms
3. **Testing**: Test on low-end devices
4. **Profiling**: Use Unity Profiler and React Native performance tools
5. **Optimization**: Profile before optimizing

