---
sidebar_position: 2
---

# Example Message Handling

Complete example demonstrating bidirectional communication between React Native and Unity.

## React Native Side

```tsx
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import UnityView, { UnityModule, UnityViewMessage } from '@azesmway/react-native-unity';

export default function App() {
  const [score, setScore] = useState(0);
  const [gameStatus, setGameStatus] = useState('Ready');

  const handleUnityMessage = (message: UnityViewMessage) => {
    switch (message.name) {
      case 'OnScoreUpdate':
        setScore(parseInt(message.data || '0'));
        break;
      case 'OnGameOver':
        setGameStatus('Game Over');
        break;
      case 'OnGameStart':
        setGameStatus('Playing');
        break;
      default:
        console.log('Unknown message:', message);
    }
  };

  const startGame = () => {
    UnityModule.postMessage('GameManager', 'StartGame', '');
    setGameStatus('Starting...');
  };

  const resetGame = () => {
    UnityModule.postMessage('GameManager', 'ResetGame', '');
    setScore(0);
    setGameStatus('Ready');
  };

  return (
    <View style={styles.container}>
      <View style={styles.ui}>
        <Text style={styles.status}>Status: {gameStatus}</Text>
        <Text style={styles.score}>Score: {score}</Text>
        <View style={styles.buttons}>
          <Button title="Start Game" onPress={startGame} />
          <Button title="Reset" onPress={resetGame} />
        </View>
      </View>
      <UnityView
        style={styles.unity}
        onUnityMessage={handleUnityMessage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ui: {
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  status: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  score: {
    fontSize: 16,
    marginTop: 10,
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 10,
  },
  unity: {
    flex: 1,
  },
});
```

## Unity Side (C#)

```csharp
using UnityEngine;

public class GameManager : MonoBehaviour
{
    private int currentScore = 0;

    void Start()
    {
        // Initialize game
    }

    public void StartGame(string data)
    {
        Debug.Log("Game started from React Native");
        // Start your game logic
        SendMessageToRN("OnGameStart", "");
    }

    public void ResetGame(string data)
    {
        currentScore = 0;
        UpdateScore();
        Debug.Log("Game reset from React Native");
    }

    public void OnScoreChanged(int newScore)
    {
        currentScore = newScore;
        UpdateScore();
    }

    private void UpdateScore()
    {
        UnityMessageManager.Instance.SendMessageToRN(
            "OnScoreUpdate",
            currentScore.ToString()
        );
    }

    public void GameOver()
    {
        UnityMessageManager.Instance.SendMessageToRN(
            "OnGameOver",
            ""
        );
    }
}
```

