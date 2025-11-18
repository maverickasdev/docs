---
sidebar_position: 4
---

# Communicating Unity → React Native

Receive messages from Unity in React Native.

## Using onUnityMessage Callback

Handle messages from Unity using the `onUnityMessage` prop:

```tsx
import React from 'react';
import UnityView, { UnityViewMessage } from '@azesmway/react-native-unity';

export default function App() {
  const handleUnityMessage = (message: UnityViewMessage) => {
    console.log('Message from Unity:', message);
    
    // Access message properties
    const { name, data, gameObject, methodName } = message;
    
    // Process the message
    if (name === 'GameOver') {
      // Handle game over event
    }
  };

  return (
    <UnityView
      style={{ flex: 1 }}
      onUnityMessage={handleUnityMessage}
    />
  );
}
```

## Unity Side: Sending Messages

In Unity, use `UnityMessageManager` to send messages:

```csharp
using UnityEngine;

public class GameController : MonoBehaviour
{
    public void SendScoreToReactNative(int score)
    {
        UnityMessageManager.Instance.SendMessageToRN(
            "OnScoreUpdate",
            score.ToString()
        );
    }
    
    public void SendGameOver()
    {
        UnityMessageManager.Instance.SendMessageToRN(
            "OnGameOver",
            ""
        );
    }
}
```

## Message Format

Unity messages are received as `UnityViewMessage` objects:

```typescript
interface UnityViewMessage {
  name: string;        // Message name/event type
  data?: any;          // Optional data payload
  gameObject?: string; // Source GameObject (if applicable)
  methodName?: string; // Method name (if applicable)
}
```

## Example: Handling Different Message Types

```tsx
const handleUnityMessage = (message: UnityViewMessage) => {
  switch (message.name) {
    case 'OnScoreUpdate':
      setScore(parseInt(message.data));
      break;
    case 'OnGameOver':
      showGameOverScreen();
      break;
    case 'OnLevelComplete':
      navigateToNextLevel();
      break;
    default:
      console.log('Unknown message:', message);
  }
};
```

