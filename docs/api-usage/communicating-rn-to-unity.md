---
sidebar_position: 3
---

# Communicating React Native → Unity

Send messages from React Native to Unity.

## Using postMessage

Use the `postMessage` method to send messages to Unity:

```typescript
import UnityView, { UnityModule } from '@azesmway/react-native-unity';

// Send message to Unity
UnityModule.postMessage(
  'GameObjectName',  // GameObject name in Unity
  'MethodName',      // Method name to call
  'MessageData'      // Data to send (string)
);
```

## Example: Sending Data to Unity

```tsx
import React, { useRef } from 'react';
import { Button, View } from 'react-native';
import UnityView, { UnityModule } from '@azesmway/react-native-unity';

export default function App() {
  const sendToUnity = () => {
    UnityModule.postMessage(
      'GameManager',
      'OnReactNativeMessage',
      JSON.stringify({ action: 'startGame', level: 1 })
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <UnityView style={{ flex: 1 }} />
      <Button title="Send to Unity" onPress={sendToUnity} />
    </View>
  );
}
```

## Unity Side Setup

In Unity, create a script to receive messages:

```csharp
using UnityEngine;

public class GameManager : MonoBehaviour
{
    public void OnReactNativeMessage(string message)
    {
        Debug.Log($"Received from React Native: {message}");
        // Parse JSON if needed
        // Process the message
    }
}
```

## Best Practices

- Always stringify complex data before sending
- Use consistent GameObject and method names
- Handle errors gracefully on Unity side
- Validate data before processing in Unity

