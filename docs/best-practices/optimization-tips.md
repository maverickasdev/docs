---
sidebar_position: 2
---

# Optimization Tips

Performance optimization strategies for Unity in React Native.

## Unity Build Optimization

### Build Settings

1. **Strip Engine Code**: Enable in Player Settings
2. **Managed Stripping Level**: Use "High" for release builds
3. **Scripting Backend**: Always use IL2CPP
4. **Compression**: Use appropriate compression for your use case

### Asset Optimization

1. **Texture Compression**: Use platform-specific compression
2. **Audio Compression**: Compress audio files appropriately
3. **Mesh Optimization**: Reduce polygon count where possible
4. **Animation**: Use efficient animation compression

### Code Optimization

1. **Object Pooling**: Reuse objects instead of instantiating
2. **Caching**: Cache frequently accessed components
3. **Coroutines**: Use coroutines for non-blocking operations
4. **Avoid Update**: Use events instead of Update when possible

## React Native Optimization

### Component Optimization

```tsx
// Use React.memo for UnityView wrapper
const UnityWrapper = React.memo(({ onMessage }) => {
  return <UnityView onUnityMessage={onMessage} />;
});

// Memoize callbacks
const handleMessage = useCallback((message) => {
  // Handle message
}, []);
```

### Memory Management

1. **Unload Unity**: Always unload when not needed
2. **Lifecycle Management**: Pause/resume appropriately
3. **Image Optimization**: Optimize images in React Native
4. **Bundle Size**: Use code splitting if needed

## Communication Optimization

### Message Batching

Instead of sending multiple messages:

```typescript
// Bad: Multiple messages
UnityModule.postMessage('Game', 'UpdateScore', '100');
UnityModule.postMessage('Game', 'UpdateHealth', '50');
UnityModule.postMessage('Game', 'UpdateLevel', '2');

// Good: Single batched message
UnityModule.postMessage('Game', 'UpdateState', JSON.stringify({
  score: 100,
  health: 50,
  level: 2
}));
```

### Debouncing

Debounce frequent updates:

```typescript
import { debounce } from 'lodash';

const debouncedUpdate = debounce((data) => {
  UnityModule.postMessage('Game', 'Update', JSON.stringify(data));
}, 100);
```

## Rendering Optimization

### Frame Rate Management

```csharp
// In Unity, adjust quality based on performance
void Update()
{
    if (Application.targetFrameRate != 60)
    {
        Application.targetFrameRate = 60;
    }
}
```

### Quality Settings

Allow runtime quality adjustment:

```csharp
public void SetQualityLevel(int level)
{
    QualitySettings.SetQualityLevel(level);
    SendToReactNative("QualityChanged", level.ToString());
}
```

## Platform-Specific Optimization

### Android

1. Use **Vulkan** or **OpenGL ES 3.0+**
2. Enable **GPU Instancing** where possible
3. Use **Texture Arrays** for similar textures
4. Optimize **Draw Calls**

### iOS

1. Use **Metal** rendering API
2. Enable **Metal Editor Support**
3. Use **Texture Compression** (ASTC)
4. Optimize for **ARM64** architecture

## Monitoring and Profiling

### Unity Profiler

- Use Unity Profiler to identify bottlenecks
- Monitor CPU, GPU, and memory usage
- Profile on target devices

### React Native Performance

- Use React DevTools Profiler
- Monitor component render times
- Check for unnecessary re-renders

### Tools

- **Unity Profiler**: Built-in performance analysis
- **React Native Debugger**: Debug and profile RN
- **Xcode Instruments**: iOS profiling
- **Android Profiler**: Android performance analysis

