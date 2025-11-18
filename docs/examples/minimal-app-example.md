---
sidebar_position: 1
---

# Minimal App.js Example

A minimal example showing basic Unity integration in a React Native app.

## Complete Example

```tsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import UnityView from '@azesmway/react-native-unity';

export default function App() {
  return (
    <View style={styles.container}>
      <UnityView
        style={styles.unity}
        onUnityMessage={(message) => {
          console.log('Unity message:', message);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  unity: {
    flex: 1,
  },
});
```

## Key Points

- Import `UnityView` from the package
- Use `UnityView` as a regular React Native component
- Handle Unity messages with `onUnityMessage` callback
- Style the view using standard React Native styles

## Running the Example

1. Ensure Unity builds are properly integrated (see Platform Integration Steps)
2. Run the app:
   ```bash
   npm run android
   # or
   npm run ios
   ```

