---
sidebar_position: 1
---

# Importing UnityView

Import and use the UnityView component in your React Native code.

## Basic Import

```typescript
import UnityView from '@azesmway/react-native-unity';
```

## TypeScript Support

If using TypeScript, the package includes type definitions:

```typescript
import UnityView, { UnityViewMessage } from '@azesmway/react-native-unity';
```

## Basic Usage

```tsx
import React from 'react';
import { View } from 'react-native';
import UnityView from '@azesmway/react-native-unity';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <UnityView
        style={{ flex: 1 }}
        onUnityMessage={(message) => {
          console.log('Message from Unity:', message);
        }}
      />
    </View>
  );
}
```

