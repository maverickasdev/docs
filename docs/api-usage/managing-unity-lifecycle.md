---
sidebar_position: 5
---

# Managing Unity Lifecycle

Control Unity player lifecycle (pause, resume, unload) from React Native.

## Lifecycle Methods

### Pause Unity

Pause the Unity player:

```typescript
import { UnityModule } from '@azesmway/react-native-unity';

UnityModule.pause();
```

### Resume Unity

Resume a paused Unity player:

```typescript
UnityModule.resume();
```

### Unload Unity

Unload the Unity player (frees memory):

```typescript
UnityModule.unload();
```

## Example: Lifecycle Management

```tsx
import React, { useEffect } from 'react';
import { AppState, View } from 'react-native';
import UnityView, { UnityModule } from '@azesmway/react-native-unity';

export default function App() {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'background') {
        UnityModule.pause();
      } else if (nextAppState === 'active') {
        UnityModule.resume();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const handleUnload = () => {
    UnityModule.unload();
  };

  return (
    <View style={{ flex: 1 }}>
      <UnityView
        style={{ flex: 1 }}
        onPlayerUnload={() => {
          console.log('Unity player unloaded');
        }}
        onPlayerQuit={() => {
          console.log('Unity player quit');
        }}
      />
    </View>
  );
}
```

## Lifecycle Callbacks

### onPlayerUnload

Called when Unity player is unloaded:

```tsx
<UnityView
  onPlayerUnload={() => {
    // Cleanup or navigation logic
  }}
/>
```

### onPlayerQuit

Called when Unity player quits:

```tsx
<UnityView
  onPlayerQuit={() => {
    // Handle quit event
  }}
/>
```

## Best Practices

- Pause Unity when app goes to background
- Resume Unity when app comes to foreground
- Unload Unity when navigating away from Unity view
- Handle lifecycle events to prevent memory leaks
- Test lifecycle management on both platforms

