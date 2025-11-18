---
sidebar_position: 1
---

# Structuring the Unity Project

Best practices for organizing your Unity project for React Native integration.

## Project Organization

### Folder Structure

Organize your Unity project with clear separation:

```
UnityProject/
├── Assets/
│   ├── Scripts/
│   │   ├── Managers/
│   │   │   └── ReactNativeBridge.cs
│   │   ├── Game/
│   │   └── UI/
│   ├── Scenes/
│   │   └── MainScene.unity
│   ├── Prefabs/
│   ├── Materials/
│   ├── Textures/
│   └── StreamingAssets/
│       └── config.json
└── ProjectSettings/
```

## Communication Bridge

### Centralized Message Handler

Create a dedicated manager for React Native communication:

```csharp
using UnityEngine;

public class ReactNativeBridge : MonoBehaviour
{
    public static ReactNativeBridge Instance { get; private set; }

    void Awake()
    {
        if (Instance == null)
        {
            Instance = this;
            DontDestroyOnLoad(gameObject);
        }
        else
        {
            Destroy(gameObject);
        }
    }

    public void SendToReactNative(string eventName, string data)
    {
        UnityMessageManager.Instance.SendMessageToRN(eventName, data);
    }
}
```

## Scene Management

### Main Scene Setup

1. Create a persistent GameObject for the bridge
2. Use DontDestroyOnLoad for managers
3. Keep scene hierarchy clean and organized
4. Use prefabs for reusable components

## Script Organization

### Naming Conventions

- Use clear, descriptive names
- Prefix manager classes with "Manager"
- Use namespaces for organization:
  ```csharp
  namespace YourGame.Managers
  {
      public class GameManager { }
  }
  ```

### Separation of Concerns

- Keep React Native communication separate from game logic
- Use events/delegates for internal communication
- Create interfaces for testability

## Asset Management

### StreamingAssets Usage

Use StreamingAssets for:
- Configuration files
- Data files that need runtime access
- Files that may be updated without rebuilding

### Asset Organization

- Group related assets in folders
- Use consistent naming conventions
- Keep asset sizes optimized

## Build Configuration

### Player Settings

- Set consistent company and product names
- Configure bundle identifiers early
- Set appropriate icons and splash screens

### Quality Settings

- Create quality presets for different devices
- Allow runtime quality adjustment
- Test on target devices

