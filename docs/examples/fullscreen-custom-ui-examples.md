---
sidebar_position: 3
---

# Fullscreen & Custom UI Examples

Examples showing fullscreen Unity view and custom UI overlays.

## Fullscreen Example

```tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import UnityView from '@azesmway/react-native-unity';

export default function FullscreenExample() {
  return (
    <View style={styles.container}>
      <UnityView
        style={StyleSheet.absoluteFill}
        fullScreen={true}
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
  },
});
```

## Custom UI Overlay Example

```tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import UnityView, { UnityModule } from '@azesmway/react-native-unity';

export default function CustomUIExample() {
  const [showUI, setShowUI] = useState(true);
  const [score, setScore] = useState(0);

  return (
    <View style={styles.container}>
      <UnityView
        style={styles.unity}
        onUnityMessage={(message) => {
          if (message.name === 'OnScoreUpdate') {
            setScore(parseInt(message.data || '0'));
          }
        }}
      />
      
      {showUI && (
        <View style={styles.overlay}>
          <View style={styles.uiPanel}>
            <Text style={styles.scoreText}>Score: {score}</Text>
            
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                UnityModule.postMessage('GameManager', 'PauseGame', '');
              }}
            >
              <Text style={styles.buttonText}>Pause</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                UnityModule.postMessage('GameManager', 'ResumeGame', '');
              }}
            >
              <Text style={styles.buttonText}>Resume</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.closeButton]}
              onPress={() => setShowUI(false)}
            >
              <Text style={styles.buttonText}>Hide UI</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      
      {!showUI && (
        <TouchableOpacity
          style={styles.showUIButton}
          onPress={() => setShowUI(true)}
        >
          <Text style={styles.showUIButtonText}>Show UI</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  unity: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uiPanel: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 20,
    borderRadius: 10,
    minWidth: 200,
  },
  scoreText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    marginVertical: 5,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#FF3B30',
    marginTop: 10,
  },
  showUIButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 10,
    borderRadius: 5,
  },
  showUIButtonText: {
    color: '#fff',
    fontSize: 12,
  },
});
```

## Floating UI Example

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import UnityView from '@azesmway/react-native-unity';

export default function FloatingUIExample() {
  return (
    <View style={styles.container}>
      <UnityView style={styles.unity} />
      
      {/* Floating UI elements */}
      <View style={styles.floatingUI}>
        <View style={styles.floatingButton}>
          <Text style={styles.floatingButtonText}>⚙️</Text>
        </View>
        <View style={styles.floatingButton}>
          <Text style={styles.floatingButtonText}>ℹ️</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  unity: {
    flex: 1,
  },
  floatingUI: {
    position: 'absolute',
    top: 50,
    right: 20,
    gap: 10,
  },
  floatingButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingButtonText: {
    fontSize: 20,
  },
});
```

