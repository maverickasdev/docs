# Complete Documentation

*Generated from 37 documentation files*

---

<!-- Source: intro.md -->

# Introduction

The plugin that allows you to embed a **Unity project** into **React Native** as a full-fledged component. The plugin now supports the new architecture.

## What is @azesmway/react-native-unity

@azesmway/react-native-unity is a React Native library that enables seamless integration of Unity games and applications into React Native projects. It provides a native bridge between React Native and Unity, allowing you to embed Unity content as a component within your React Native app.

## Features

- Full Unity integration as a React Native component
- Bidirectional communication between React Native and Unity
- Support for both Android and iOS platforms
- New Architecture (Fabric) support
- Lifecycle management (pause, resume, unload)
- Customizable Unity view with props
- StreamingAssets support

## Supported Platforms

- **Android**: Minimum SDK version 21+
- **iOS**: iOS 11.0+

## Requirements

- React Native 0.60+
- Unity 2020.3 LTS or later
- Android Studio (for Android development)
- Xcode (for iOS development)
- Node.js 14+ and npm/yarn



---

<!-- Source: api-usage/communicating-rn-to-unity.md -->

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



---

<!-- Source: api-usage/communicating-unity-to-rn.md -->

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



---

<!-- Source: api-usage/importing-unityview.md -->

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



---

<!-- Source: api-usage/managing-unity-lifecycle.md -->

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



---

<!-- Source: api-usage/unityview-props.md -->

# UnityView Props

Complete reference of UnityView component props.

## Props Reference

### `style`
- **Type**: `ViewStyle`
- **Description**: Style object for the Unity view container
- **Required**: No
- **Example**: `style={{ flex: 1, backgroundColor: '#000' }}`

### `onUnityMessage`
- **Type**: `(message: UnityViewMessage) => void`
- **Description**: Callback function called when Unity sends a message to React Native
- **Required**: No
- **Example**: 
```typescript
onUnityMessage={(message) => {
  console.log('Unity says:', message);
}}
```

### `onPlayerUnload`
- **Type**: `() => void`
- **Description**: Callback called when Unity player is unloaded
- **Required**: No

### `onPlayerQuit`
- **Type**: `() => void`
- **Description**: Callback called when Unity player quits
- **Required**: No

### `fullScreen`
- **Type**: `boolean`
- **Description**: Whether Unity view should be fullscreen
- **Required**: No
- **Default**: `false`

## UnityViewMessage Type

```typescript
interface UnityViewMessage {
  name: string;
  data?: any;
  gameObject?: string;
  methodName?: string;
}
```



---

<!-- Source: assets-guide/getting-started.md -->

# Getting Started

Step-by-step guide for exporting Unity projects and importing them into React Native.

## Export Project from Unity

- [UNITY VERSION >= 2020.x](https://unity3d.com/ru/get-unity/download/archive)

### iOS

**UNITY PLAYER SETTINGS**

1. `Multitasking` -> `Requires Fullscreen` -> no selection set !
2. `Status Bar` -> `Status Bar Hidden` -> no selection set !
3. `Other Settings` -> `Target SDK` -> select `Device SDK` or `Simulator SDK`

### Android

**BUILD SETTINGS**

1. `Export project` -> selection set !

**UNITY PLAYER SETTINGS**

1. `Resolution and Presentation` -> `Fullscreen Mode` -> select `Windowed`
2. `Resolution and Presentation` -> `Resizable Window` -> selection set !
3. `Resolution and Presentation` -> `Hide Navigation Bar` -> no selection set !
4. `Resolution and Presentation` -> `Render outside safe area` -> no selection set !
5. `Other Settings` -> `Scripting Backend` -> select `IL2CPP`
6. `Other Settings` -> `Target Architectures` -> `ARM64` -> selection set !

## Import Project in React Native

1. Install `react-native-unity2` via `npm`
2. Move your Unity project to `unity` folder at project root

### iOS

1. Run `pod install`
2. Build Unity app to `[project_root]/unity/builds/ios`
   > **NB:** Remember to build the Xcode project generated by Unity first, because an intact UnityFramework.framework is required to successfully build your workspace afterwards.
3. Add `Unity-iPhone.xcodeproj` to your workspace: `Menu` -> `File` -> `Add Files to [workspace_name]...` -> `[project_root]/unity/builds/ios/Unity-iPhone.xcodeproj`
4. Add `UnityFramework.framework` to `Frameworks, Libraries, and Embedded Content`:
   - select `your_app` target in workspace
   - in `General` / `Frameworks, Libraries, and Embedded Content` press `+`
   - select `Unity-iPhone/Products/UnityFramework.framework`
   - in `Build Phases` remove `UnityFramework.framework` from `Linked Frameworks and Libraries` ( select it and press `-` )
   - in `Build Phases` move `Embedded Frameworks` before `Compile Sources` ( drag and drop )
5. Add `Data` to `Copy Bundle Resources`
   - select `Unity-iPhone` project in workspace
   - select `UnityFramework` in targets
   - in `Build Phases` add `Data` to `Copy Bundle Resources`

#### Objective-C

<details>
<summary>Click to expand!</summary>

Add the following lines to your `main.m` file

```objectivec
#import <UIKit/UIKit.h>
#import <RNUnity/RNUnity.h>

#import "AppDelegate.h"

int main(int argc, char * argv[]) {
  @autoreleasepool {
    [RNUnity setArgc:argc];
    [RNUnity setArgv:argv];
    return UIApplicationMain(argc, argv, nil, NSStringFromClass([AppDelegate class]));
  }
}
```

Add the following lines to your `AppDelegate.mm` file

```objectivec
#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>
#import <RNUnity/RNUnity.h>

- (void)applicationWillResignActive:(UIApplication *)application { [[[RNUnity ufw] appController] applicationWillResignActive: application]; }
- (void)applicationDidEnterBackground:(UIApplication *)application { [[[RNUnity ufw] appController] applicationDidEnterBackground: application]; }
- (void)applicationWillEnterForeground:(UIApplication *)application { [[[RNUnity ufw] appController] applicationWillEnterForeground: application]; }
- (void)applicationDidBecomeActive:(UIApplication *)application { [[[RNUnity ufw] appController] applicationDidBecomeActive: application]; }
- (void)applicationWillTerminate:(UIApplication *)application { [[[RNUnity ufw] appController] applicationWillTerminate: application]; }

@end
```

</details>

#### Swift

<details>
<summary>Click to expand!</summary>

Make the following changes to your `AppDelegate.swift` file

```swift
@UIApplicationMain
class AppDelegate: UIApplicationDelegate {
  init() {
    RNUnity.initFromSwift()
  }

  func applicationWillResignActive(_ application: UIApplication) {
    RNUnity.applicationWillResignActive(application)
  }

  func applicationDidEnterBackground(_ application: UIApplication) {
    RNUnity.applicationDidEnterBackground(application)
  }

  func applicationWillEnterForeground(_ application: UIApplication) {
    RNUnity.applicationWillEnterForeground(application)
  }

  func applicationDidBecomeActive(_ application: UIApplication) {
    RNUnity.applicationDidBecomeActive(application)
  }

  func applicationWillTerminate(_ application: UIApplication) {
    RNUnity.applicationWillTerminate(application)
  }
}
```

</details>

### Android

1. Create directory into `android/app/libs`

2. Copy libs from `<project_name>/unity/builds/android/unityLibrary/libs/*` to `android/app/libs`

3. Add ndk support into `android/app/build.gradle`

   ```gradle
   defaultConfig {
       ...
       ndk {
           abiFilters "armeabi-v7a", "arm64-v8a"
       }
   }
   ```

4. Append the following lines to `android/settings.gradle`:

   ```gradle
   include ':unityLibrary'
   project(':unityLibrary').projectDir=new File('..\\unity\\builds\\android\\unityLibrary')
   ```

5. Insert the following lines inside the dependencies block in `android/app/build.gradle`:

   ```gradle
     implementation project(':unityLibrary')
     implementation files("${project(':unityLibrary').projectDir}/libs/unity-classes.jar")
   ```

6. Add strings to `res/values/strings.xml`

   ```xml
   <string name="game_view_content_description">Game view</string>
   <string name="unity_root">unity_root</string>
   ```

7. Update `.MainActivity` into `AndroidManifest.xml`

   ```xml
   <application
     ...
     android:extractNativeLibs="true">

   <activity
     android:name=".MainActivity"
     ...
     android:configChanges="mcc|mnc|locale|touchscreen|keyboard|keyboardHidden|navigation|orientation|screenLayout|uiMode|screenSize|smallestScreenSize|fontScale|layoutDirection|density"
     android:hardwareAccelerated="true">
   ```

8. Setup `minSdkVersion` greater than or equal to `21`

9. Remove `<intent-filter>...</intent-filter>` from `<project_name>/unity/builds/android/unityLibrary/src/main/AndroidManifest.xml` at unityLibrary to leave only integrated version.

10. Add to `android/gradle.properties`

    ```properties
    unityStreamingAssets=.unity3d
    ```

11. Add to `build.gradle`

    ```gradle
    allprojects {
        repositories {
            flatDir {
                dirs "$rootDir/app/libs"
            }
        }
    }
    ```

12. In `<project_name>/unity/builds/android/unityLibrary/src/main/AndroidManifest.xml`
    delete `android:icon="@mipmap/app_icon"` and `android:theme="@style/UnityThemeSelector"` if they are installed



---

<!-- Source: assets-guide/unity-artifacts.md -->

# Unity Artifacts

Unity artifacts must be added before building the React Native app.

## Locations (in React Native app)

### Android

- `unity/android/unityLibrary-release.aar`

> The filename of the AAR can be edited in `build.gradle` located in the same directory, to switch between `debug` and `release` variants of your Unity artifact.

### iOS

- `unity/ios/UnityFramework.xcframework/ios-arm64/UnityFramework.framework` (Device SDK)
- `unity/ios/UnityFramework.xcframework/ios-x86_64-simulator/UnityFramework.framework` (Simulator SDK)

## Building Unity Artifacts

### Android (Android Studio)

1. Export an Android project from Unity to somewhere on your computer.

2. Open the generated project in Android Studio.

3. Go to _Build Variants_ and change _Active Build Variant_ to _Release_:

   - ![Select Build Variant](/img/assets/android-studio1.png)
   - ![Active Build Variant](/img/assets/android-studio2.png)

4. Press _Execute Gradle Task_ in the _Gradle_ panel. Type in `gradle build` and execute.

   - ![Execute Gradle Task](/img/assets/android-studio3.png)

5. Find `unityLibrary-release.aar` at `unityLibrary/build/outputs/aar/unityLibrary-release.aar`.

6. Copy this file into the React Native project.
   - `unity/android/unityLibrary-release.aar`

### iOS (Xcode)

1. Export an iOS project from Unity to somewhere on your computer.

2. Open the generated project in Xcode.

3. Go to _Edit Scheme_ and change _Build Configuration_ to _Release_:

   - ![Edit Scheme](/img/assets/xcode1.png)
   - ![Release configuration](/img/assets/xcode2.png)

4. Build the project:

   - <kbd>⌘</kbd> + <kbd>B</kbd>

5. Find the resulting framework by right-clicking _UnityFramework_ in the project explorer and _Show in Finder_:

   - ![Show in Finder](/img/assets/xcode3.png)
   - ![UnityFramework](/img/assets/xcode4.png)

6. Copy this framework into the React Native project.

   - `unity/ios/UnityFramework.xcframework/ios-arm64/UnityFramework.framework`

7. Repeat steps 1 to 6 for iOS Simulator if necessary.
   - Make sure to select _Simulator SDK_ in Unity player settings before exporting.



---

<!-- Source: best-practices/large-build-size-management.md -->

# Large Build Size Management

Strategies for managing large Unity build sizes in React Native apps.

## Unity Build Size Reduction

### Player Settings

1. **Strip Engine Code**: Enable to remove unused Unity code
2. **Managed Stripping Level**: Set to "High" for maximum reduction
3. **Scripting Backend**: IL2CPP is more efficient than Mono
4. **Compression Method**: Choose appropriate compression

### Asset Optimization

1. **Texture Compression**: Use platform-optimized formats
   - Android: ETC2 or ASTC
   - iOS: ASTC or PVRTC
2. **Audio Compression**: Use compressed audio formats
3. **Remove Unused Assets**: Clean up unused resources
4. **Asset Bundles**: Move large assets to downloadable bundles

### Code Stripping

1. **Link.xml**: Preserve required code:
   ```xml
   <linker>
       <assembly fullname="YourAssembly" preserve="all"/>
   </linker>
   ```
2. **Managed Stripping**: Balance between size and functionality
3. **Remove Debug Code**: Strip debug symbols in release

## React Native App Size

### Android Optimization

1. **APK Split**: Split by architecture:
   ```gradle
   android {
       splits {
           abi {
               enable true
               reset()
               include 'armeabi-v7a', 'arm64-v8a'
           }
       }
   }
   ```
2. **App Bundle**: Use AAB format for Play Store
3. **ProGuard**: Enable code shrinking and obfuscation

### iOS Optimization

1. **App Thinning**: Enable in Xcode
2. **Bitcode**: Disable (not compatible with Unity)
3. **Asset Catalogs**: Use for images
4. **Remove Simulator Architectures**: For release builds

## Asset Delivery Strategies

### On-Demand Assets

Use asset bundles for large content:

```csharp
// Load asset bundle on demand
IEnumerator LoadAssetBundle(string bundleName)
{
    var request = AssetBundle.LoadFromFileAsync(path);
    yield return request;
    // Use assets
}
```

### StreamingAssets Alternatives

1. **Remote Assets**: Host large files remotely
2. **Progressive Download**: Download assets as needed
3. **Caching**: Cache downloaded assets locally

## Build Configuration

### Development vs Production

1. **Development Builds**: Include debug symbols and tools
2. **Release Builds**: Strip everything possible
3. **Separate Configs**: Use different settings per build type

### Platform-Specific Builds

1. **Android**: Optimize for target devices
2. **iOS**: Optimize for target iOS versions
3. **Architecture**: Include only required architectures

## Size Monitoring

### Track Build Sizes

1. Monitor APK/IPA sizes over time
2. Set size budgets
3. Use tools to analyze what's taking space

### Analysis Tools

- **Android**: `bundletool` for AAB analysis
- **iOS**: Xcode Archive size analysis
- **Unity**: Build Report window

## Best Practices

1. **Regular Audits**: Review build sizes regularly
2. **Incremental Optimization**: Optimize gradually
3. **Test Impact**: Test after each optimization
4. **Document Changes**: Keep notes on optimizations
5. **Balance**: Balance size vs quality/features

## Target Sizes

### Recommended Limits

- **Android APK**: < 100MB (use AAB for larger)
- **iOS IPA**: < 200MB (over-the-air limit)
- **Unity Build**: Keep as small as possible

### When to Use Alternatives

- **Asset Bundles**: For content > 50MB
- **Remote Assets**: For frequently updated content
- **Streaming**: For configuration/data files only



---

<!-- Source: best-practices/optimization-tips.md -->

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



---

<!-- Source: best-practices/structuring-unity-project.md -->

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



---

<!-- Source: configuration/available-props.md -->

# Available Props

Complete reference of all UnityView component props.

## Props Table

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `style` | `ViewStyle` | No | - | Style for the Unity view container |
| `onUnityMessage` | `(message: UnityViewMessage) => void` | No | - | Callback for messages from Unity |
| `onPlayerUnload` | `() => void` | No | - | Callback when Unity player unloads |
| `onPlayerQuit` | `() => void` | No | - | Callback when Unity player quits |
| `fullScreen` | `boolean` | No | `false` | Enable fullscreen mode |

## Type Definitions

### UnityViewMessage

```typescript
interface UnityViewMessage {
  name: string;        // Message name/event identifier
  data?: any;          // Optional data payload
  gameObject?: string; // Source GameObject name
  methodName?: string; // Method name that sent the message
}
```

## Usage Examples

### Basic Props

```tsx
<UnityView
  style={{ flex: 1 }}
  onUnityMessage={(message) => console.log(message)}
/>
```

### With All Callbacks

```tsx
<UnityView
  style={{ flex: 1 }}
  fullScreen={true}
  onUnityMessage={(message) => {
    // Handle Unity messages
  }}
  onPlayerUnload={() => {
    // Handle unload
  }}
  onPlayerQuit={() => {
    // Handle quit
  }}
/>
```



---

<!-- Source: configuration/performance-notes.md -->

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



---

<!-- Source: configuration/platform-specific-settings.md -->

# Platform-Specific Settings

Platform-specific configuration options and requirements.

## Android Settings

### Gradle Configuration

In `android/app/build.gradle`:

```gradle
android {
    defaultConfig {
        minSdkVersion 21
        targetSdkVersion 33
        // ... other config
    }
    
    packagingOptions {
        pickFirst 'lib/armeabi-v7a/libunity.so'
        pickFirst 'lib/arm64-v8a/libunity.so'
        pickFirst 'lib/x86/libunity.so'
    }
}
```

### ProGuard Rules

If using ProGuard, add to `android/app/proguard-rules.pro`:

```
-keep class com.unity3d.** { *; }
-keep class com.unity.** { *; }
-dontwarn com.unity3d.**
```

### Permissions

Required permissions in `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

## iOS Settings

### Framework Search Paths

In Xcode Build Settings:
- Add `$(SRCROOT)/UnityFramework.framework` to Framework Search Paths

### Info.plist Requirements

```xml
<key>MinimumOSVersion</key>
<string>11.0</string>
<key>NSCameraUsageDescription</key>
<string>Camera access for Unity</string>
<key>NSMicrophoneUsageDescription</key>
<string>Microphone access for Unity</string>
```

### Bitcode

- Disable Bitcode for Unity framework compatibility
- Set `ENABLE_BITCODE = NO` in Build Settings

### Architectures

- Ensure ARM64 architecture is included
- Remove simulator architectures from release builds if needed

## Common Platform Differences

| Feature | Android | iOS |
|---------|---------|-----|
| Build Location | `android/unityLibrary/` | `ios/UnityFramework.framework/` |
| StreamingAssets | `assets/StreamingAssets/` | `Data/Raw/StreamingAssets/` |
| Minimum Version | API 21 (Android 5.0) | iOS 11.0 |
| Native Libraries | `.so` files | Framework bundle |



---

<!-- Source: examples/fullscreen-custom-ui-examples.md -->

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



---

<!-- Source: examples/message-handling-example.md -->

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



---

<!-- Source: examples/minimal-app-example.md -->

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



---

<!-- Source: installation/dependencies-compatibility.md -->

# Dependencies & Compatibility

## Required Dependencies

The package automatically includes the following native dependencies:

### Android
- Unity Android Player libraries
- Unity classes and native modules

### iOS
- UnityFramework.framework
- Unity native modules

## React Native Compatibility

| Package Version | React Native Version | Unity Version |
|----------------|---------------------|---------------|
| Latest         | 0.60+               | 2020.3 LTS+   |
| Latest         | 0.70+               | 2020.3 LTS+   |
| Latest         | 0.72+ (New Arch)    | 2020.3 LTS+   |

## Node.js Requirements

- Node.js 14.0 or higher
- npm 6.0+ or yarn 1.22+



---

<!-- Source: installation/installing-package.md -->

# Installing the Package

Install the package using npm or yarn:

```bash
npm install @azesmway/react-native-unity
```

or

```bash
yarn add @azesmway/react-native-unity
```

## Post-installation

After installing the package, you'll need to:

1. Run pod install for iOS:
```bash
cd ios && pod install && cd ..
```

2. Rebuild your native projects (Android and iOS)



---

<!-- Source: installation/project-folder-structure.md -->

# Project Folder Structure

After installation, your React Native project should have the following structure:

```
your-react-native-project/
├── android/
│   └── unityLibrary/          # Unity build for Android
├── ios/
│   └── UnityFramework.framework/  # Unity build for iOS
├── src/
│   └── components/
│       └── UnityView.tsx      # Your Unity component usage
├── package.json
└── ...
```

## Key Directories

- **android/unityLibrary**: Contains the Unity build exported for Android
- **ios/UnityFramework.framework**: Contains the Unity framework for iOS
- Unity builds should be placed in these directories after exporting from Unity



---

<!-- Source: platform-integration/android-setup.md -->

# Android Setup

Complete Android integration steps for Unity in React Native.

## Updating Gradle Files

### settings.gradle

Add the Unity library to your `android/settings.gradle`:

```gradle
include ':unityLibrary'
project(':unityLibrary').projectDir = new File('unityLibrary')
```

### build.gradle (Project Level)

Ensure your project-level `android/build.gradle` includes:

```gradle
allprojects {
    repositories {
        // ... other repositories
        flatDir {
            dirs "${project(':unityLibrary').projectDir}/libs"
        }
    }
}
```

### build.gradle (App Level)

In your `android/app/build.gradle`, add:

```gradle
dependencies {
    // ... other dependencies
    implementation project(':unityLibrary')
}
```

## Adding unityLibrary

1. Place the exported `unityLibrary` folder in `android/` directory
2. Ensure `unityLibrary/build.gradle` is properly configured
3. Sync Gradle files in Android Studio

## Configuring StreamingAssets & Build Settings

### StreamingAssets Configuration

If using StreamingAssets, ensure they're in:
```
android/unityLibrary/src/main/assets/StreamingAssets/
```

### Build Settings

In `android/app/build.gradle`, configure:

```gradle
android {
    // ... other config
    packagingOptions {
        pickFirst 'lib/armeabi-v7a/libunity.so'
        pickFirst 'lib/arm64-v8a/libunity.so'
        pickFirst 'lib/x86/libunity.so'
    }
}
```

## Permissions

Add required permissions to `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<!-- Add other permissions as needed by your Unity project -->
```



---

<!-- Source: platform-integration/ios-setup.md -->

# iOS Setup

Complete iOS integration steps for Unity in React Native.

## Adding UnityFramework.framework

1. Copy `UnityFramework.framework` to `ios/` directory
2. Ensure the framework is properly signed
3. Verify framework architecture matches your build target (ARM64)

## Updating Podspec & Podfile

### Podfile

Add the Unity framework to your `ios/Podfile`:

```ruby
target 'YourApp' do
  # ... other pods
  
  # Unity Framework
  pod 'UnityFramework', :path => './UnityFramework.framework'
end
```

Then run:
```bash
cd ios && pod install && cd ..
```

### Podspec (if using)

If you have a custom podspec, ensure it includes:

```ruby
s.vendored_frameworks = 'UnityFramework.framework'
```

## Xcode Configuration

### General Settings

1. Open `ios/YourApp.xcworkspace` in Xcode
2. Select your app target
3. Go to **General** tab
4. Under **Frameworks, Libraries, and Embedded Content**:
   - Add `UnityFramework.framework`
   - Set to **Embed & Sign**

### Build Settings

1. Go to **Build Settings**
2. Search for **Framework Search Paths**
3. Add: `$(SRCROOT)/UnityFramework.framework`
4. Ensure **Always Embed Swift Standard Libraries** is enabled

### Build Phases

1. Go to **Build Phases**
2. Under **Link Binary With Libraries**, verify `UnityFramework.framework` is listed
3. Under **Embed Frameworks**, ensure `UnityFramework.framework` is set to **Code Sign On Copy**

## Info.plist Requirements

Add required keys to `ios/YourApp/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>Camera access required for Unity</string>
<key>NSMicrophoneUsageDescription</key>
<string>Microphone access required for Unity</string>
<!-- Add other usage descriptions as needed -->
```

### Minimum iOS Version

Ensure `MinimumOSVersion` is set to 11.0 or higher in your Info.plist or project settings.



---

<!-- Source: react-native-integration/file-structure-overview.md -->

# File Structure Overview

Complete file structure for a React Native project with Unity integration.

## Complete Project Structure

```
your-react-native-project/
├── android/
│   ├── app/
│   │   └── src/
│   │       └── main/
│   ├── unityLibrary/              # Unity Android export
│   │   ├── build.gradle
│   │   └── src/
│   │       └── main/
│   │           ├── assets/
│   │           │   └── StreamingAssets/
│   │           └── libs/
│   ├── build.gradle
│   └── settings.gradle
├── ios/
│   ├── UnityFramework.framework/  # Unity iOS framework
│   │   └── Data/
│   │       └── Raw/
│   │           └── StreamingAssets/
│   ├── Podfile
│   └── YourApp.xcworkspace
├── src/
│   └── components/
│       └── UnityView.tsx
├── package.json
└── node_modules/
    └── @azesmway/
        └── react-native-unity/
```

## Key Files and Folders

- **android/unityLibrary/**: Complete Unity Android module
- **ios/UnityFramework.framework/**: Unity iOS framework bundle
- **StreamingAssets/**: Unity assets accessible at runtime
- Native configuration files (build.gradle, Podfile) need to be updated



---

<!-- Source: react-native-integration/folder-placement.md -->

# Folder Placement for Unity Builds

Proper placement of Unity builds is crucial for React Native integration.

## Android Unity Build Placement

Place the exported Unity Android build in:

```
your-react-native-project/
└── android/
    └── unityLibrary/    # Unity Android export goes here
```

The `unityLibrary` folder should be at the same level as your `app` folder in the Android project.

## iOS Unity Build Placement

Place the Unity framework in:

```
your-react-native-project/
└── ios/
    └── UnityFramework.framework/    # Unity iOS framework goes here
```

The framework should be directly in the `ios/` directory.

## StreamingAssets

If your Unity project uses StreamingAssets:

### Android
Place StreamingAssets in:
```
android/unityLibrary/src/main/assets/
└── StreamingAssets/
```

### iOS
Place StreamingAssets in:
```
ios/UnityFramework.framework/
└── Data/
    └── Raw/
        └── StreamingAssets/
```



---

<!-- Source: references/github-repository.md -->

# GitHub Repository

Information about the GitHub repository for @azesmway/react-native-unity.

## Repository Information

- **Repository**: GitHub repository for the package
- **Source Code**: Available on GitHub
- **Issues**: Report bugs and request features
- **Pull Requests**: Contribute to the project

## Repository Links

Visit the GitHub repository for:
- Source code
- Issue tracking
- Pull requests
- Releases and tags
- Documentation
- Examples

## Contributing

If you want to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
5. Follow contribution guidelines

## Getting Help

- **Issues**: Search existing issues or create new ones
- **Discussions**: Participate in discussions
- **Documentation**: Check repository documentation
- **Examples**: Review example projects

## Repository Features

- Source code access
- Issue tracking
- Release management
- Documentation
- Example projects
- Community contributions

## Staying Updated

- Watch the repository for updates
- Star the repository to show support
- Follow releases for new versions
- Check issues for known problems



---

<!-- Source: references/npm-package.md -->

# NPM Package

Information about the @azesmway/react-native-unity NPM package.

## Package Information

- **Package Name**: `@azesmway/react-native-unity`
- **Registry**: [npmjs.com](https://www.npmjs.com/package/@azesmway/react-native-unity)

## Installation

```bash
npm install @azesmway/react-native-unity
```

or

```bash
yarn add @azesmway/react-native-unity
```

## Package Details

Visit the NPM package page for:
- Latest version information
- Installation instructions
- Version history
- Dependencies
- Download statistics

## Package Links

- **NPM**: https://www.npmjs.com/package/@azesmway/react-native-unity
- Check the package page for the most up-to-date information

## Version Information

Check the NPM package page for:
- Current stable version
- Beta/alpha versions (if available)
- Version compatibility
- Release notes

## Reporting Issues

If you find issues with the package:
1. Check existing issues on GitHub
2. Create a new issue with details
3. Include package version and environment info



---

<!-- Source: references/tutorials-articles.md -->

# Tutorials & Articles

Additional learning resources and tutorials for Unity React Native integration.

## Official Resources

- **Package Documentation**: This documentation site
- **GitHub README**: Repository README with quick start
- **NPM Package**: Package page with basic information

## Community Resources

### Tutorials

Look for community-created tutorials on:
- YouTube
- Medium
- Dev.to
- Personal blogs

### Articles

Search for articles about:
- React Native Unity integration
- Unity mobile development
- React Native native modules
- Cross-platform game development

## Learning Path

### For React Native Developers

1. Understand React Native native modules
2. Learn Unity basics
3. Study Unity export process
4. Practice integration

### For Unity Developers

1. Learn React Native basics
2. Understand React Native component system
3. Study native module communication
4. Practice React Native integration

## Best Practices Resources

- React Native best practices
- Unity mobile optimization
- Native module development
- Cross-platform development

## Community Support

- **GitHub Discussions**: Community discussions
- **Stack Overflow**: Tag questions appropriately
- **Discord/Slack**: Community channels (if available)
- **Forums**: Unity and React Native forums

## Additional Topics

### Related Technologies

- React Native
- Unity Engine
- Native module development
- Mobile app development

### Useful Tools

- React Native Debugger
- Unity Profiler
- Xcode Instruments
- Android Profiler

## Contributing Tutorials

If you create tutorials or articles:
- Share them with the community
- Submit to repository (if applicable)
- Help improve documentation



---

<!-- Source: troubleshooting/android-build-issues.md -->

# Android Build Issues

Common Android build issues and their solutions.

## Issue: Gradle Sync Fails

### Problem
Gradle sync fails with errors related to `unityLibrary`.

### Solution
1. Verify `unityLibrary` folder is in `android/` directory
2. Check `settings.gradle` includes:
   ```gradle
   include ':unityLibrary'
   project(':unityLibrary').projectDir = new File('unityLibrary')
   ```
3. Clean and rebuild:
   ```bash
   cd android && ./gradlew clean && cd ..
   ```

## Issue: Native Library Not Found

### Problem
Error: `java.lang.UnsatisfiedLinkError: dlopen failed: library "libunity.so" not found`

### Solution
1. Verify native libraries are in `unityLibrary/libs/`:
   - `armeabi-v7a/libunity.so`
   - `arm64-v8a/libunity.so`
2. Check `build.gradle` includes the library:
   ```gradle
   implementation project(':unityLibrary')
   ```

## Issue: Duplicate Class Errors

### Problem
Build fails with duplicate class definitions.

### Solution
Add to `android/app/build.gradle`:
```gradle
android {
    packagingOptions {
        pickFirst 'lib/armeabi-v7a/libunity.so'
        pickFirst 'lib/arm64-v8a/libunity.so'
    }
}
```

## Issue: MinSdkVersion Mismatch

### Problem
Error about minimum SDK version.

### Solution
Ensure `minSdkVersion` is at least 21 in `android/app/build.gradle`:
```gradle
android {
    defaultConfig {
        minSdkVersion 21
    }
}
```

## Issue: ProGuard Errors

### Problem
ProGuard removes required Unity classes.

### Solution
Add to `android/app/proguard-rules.pro`:
```
-keep class com.unity3d.** { *; }
-keep class com.unity.** { *; }
-dontwarn com.unity3d.**
```

## Issue: Build Size Too Large

### Problem
APK size is very large.

### Solution
1. Enable ProGuard/R8
2. Use APK Split for architectures
3. Optimize Unity build settings
4. Remove unused assets from Unity project



---

<!-- Source: troubleshooting/common-unity-export-errors.md -->

# Common Unity Export Errors

Common errors when exporting Unity projects for React Native.

## Issue: Export Option Not Available

### Problem
"Export" button is grayed out or missing in Build Settings.

### Solution
1. Ensure you're on the correct platform (Android/iOS)
2. Click "Switch Platform" if needed
3. For Android: Use "Export" (not "Build")
4. For iOS: Use "Build" to generate Xcode project

## Issue: Missing Files in Export

### Problem
Exported folder missing required files or libraries.

### Solution
1. Verify Unity version (2020.3 LTS or later)
2. Check Build Settings are correct:
   - Scripting Backend: IL2CPP
   - Target Architecture: ARM64 (required)
3. Re-export the project
4. Check Unity console for export warnings

## Issue: Build Size Too Large

### Problem
Exported Unity build is very large.

### Solution
1. Enable "Strip Engine Code" in Player Settings
2. Remove unused Unity modules
3. Compress textures and audio
4. Use asset bundles for large assets
5. Check "Managed Stripping Level" settings

## Issue: Scripting Backend Errors

### Problem
Errors related to Mono vs IL2CPP.

### Solution
1. Always use **IL2CPP** for React Native:
   - Player Settings > Other Settings > Scripting Backend > IL2CPP
2. Avoid Mono scripting backend
3. Re-export after changing scripting backend

## Issue: Architecture Not Supported

### Problem
Exported build doesn't include required architectures.

### Solution
1. For Android: Include ARM64 (required) and optionally ARMv7
2. For iOS: Include ARM64 architecture
3. Check "Target Architectures" in Build Settings
4. Verify in exported files that libraries are present

## Issue: StreamingAssets Not Included

### Problem
StreamingAssets folder missing from export.

### Solution
1. Ensure StreamingAssets is in `Assets/StreamingAssets/` in Unity
2. Check that files are included in build
3. Manually copy StreamingAssets if needed:
   - Android: `android/unityLibrary/src/main/assets/StreamingAssets/`
   - iOS: `ios/UnityFramework.framework/Data/Raw/StreamingAssets/`

## Issue: Version Compatibility

### Problem
Exported build incompatible with React Native version.

### Solution
1. Use Unity 2020.3 LTS or later
2. Ensure React Native version is 0.60+
3. Check package compatibility in documentation
4. Update to latest versions if possible

## Best Practices for Export

1. **Clean Export**: Always export to a clean directory
2. **Verify Files**: Check that all required files are present
3. **Test Build**: Test the exported build before integration
4. **Document Settings**: Keep notes of export settings used
5. **Version Control**: Don't commit Unity exports to git (use .gitignore)



---

<!-- Source: troubleshooting/communication-not-working.md -->

# Communication Not Working

Troubleshooting communication issues between React Native and Unity.

## Issue: Messages Not Received in React Native

### Problem
Unity messages not appearing in `onUnityMessage` callback.

### Solution
1. Verify `onUnityMessage` prop is set:
   ```tsx
   <UnityView onUnityMessage={(msg) => console.log(msg)} />
   ```
2. Check Unity is using correct message format:
   ```csharp
   UnityMessageManager.Instance.SendMessageToRN("MessageName", "data");
   ```
3. Ensure Unity player is fully loaded before sending messages
4. Check console for any errors

## Issue: Messages Not Received in Unity

### Problem
React Native messages not reaching Unity methods.

### Solution
1. Verify GameObject name matches exactly (case-sensitive):
   ```typescript
   UnityModule.postMessage('GameObjectName', 'MethodName', 'data');
   ```
2. Check method exists and is public in Unity:
   ```csharp
   public void MethodName(string data) {
       // Method implementation
   }
   ```
3. Ensure GameObject is active in Unity scene
4. Verify method signature matches (must accept string parameter)

## Issue: Data Format Problems

### Problem
Data not parsing correctly between platforms.

### Solution
1. Always stringify complex data from React Native:
   ```typescript
   UnityModule.postMessage('GameObject', 'Method', JSON.stringify(data));
   ```
2. Parse JSON in Unity:
   ```csharp
   public void Method(string jsonData) {
       var data = JsonUtility.FromJson<YourClass>(jsonData);
   }
   ```
3. Use consistent data formats
4. Validate data before processing

## Issue: Timing Issues

### Problem
Messages sent before Unity is ready.

### Solution
1. Wait for Unity to be fully loaded:
   ```tsx
   const [unityReady, setUnityReady] = useState(false);
   
   <UnityView
     onUnityMessage={(msg) => {
       if (msg.name === 'UnityReady') {
         setUnityReady(true);
       }
     }}
   />
   ```
2. Send ready signal from Unity on Start:
   ```csharp
   void Start() {
       UnityMessageManager.Instance.SendMessageToRN("UnityReady", "");
   }
   ```
3. Only send messages after receiving ready signal

## Issue: Multiple Message Handlers

### Problem
Conflicting or duplicate message handlers.

### Solution
1. Use a single message handler with switch statement:
   ```tsx
   const handleMessage = (msg) => {
     switch(msg.name) {
       case 'Type1': // handle
       case 'Type2': // handle
     }
   };
   ```
2. Avoid multiple UnityView components
3. Centralize message handling logic

## Debugging Tips

1. **Enable Logging**: Add console.log in both RN and Unity
2. **Check Message Format**: Verify message structure matches expected format
3. **Test Incrementally**: Start with simple messages, then add complexity
4. **Use Unity Debug Log**: Check Unity console for errors
5. **Verify Lifecycle**: Ensure Unity is loaded and active



---

<!-- Source: troubleshooting/ios-build-issues.md -->

# iOS Build Issues

Common iOS build issues and their solutions.

## Issue: Framework Not Found

### Problem
Error: `UnityFramework.framework not found`

### Solution
1. Verify `UnityFramework.framework` is in `ios/` directory
2. Check Framework Search Paths in Xcode:
   - Add `$(SRCROOT)/UnityFramework.framework`
3. Ensure framework is added to "Frameworks, Libraries, and Embedded Content"
4. Set to "Embed & Sign"

## Issue: Pod Install Fails

### Problem
`pod install` fails with Unity framework errors.

### Solution
1. Clean CocoaPods cache:
   ```bash
   cd ios
   rm -rf Pods Podfile.lock
   pod cache clean --all
   pod install
   ```
2. Verify `Podfile` includes Unity framework path
3. Update CocoaPods: `sudo gem install cocoapods`

## Issue: Code Signing Errors

### Problem
Code signing fails for UnityFramework.

### Solution
1. Ensure UnityFramework is set to "Embed & Sign" in Xcode
2. Check signing certificates in Xcode project settings
3. Verify team and provisioning profiles are correct
4. Clean build folder: Product > Clean Build Folder

## Issue: Bitcode Errors

### Problem
Build fails with Bitcode-related errors.

### Solution
Disable Bitcode in Build Settings:
- Set `ENABLE_BITCODE = NO` for both app target and UnityFramework

## Issue: Architecture Mismatch

### Problem
Error about architecture compatibility.

### Solution
1. Ensure Unity build includes ARM64 architecture
2. Remove simulator architectures from release builds if needed
3. Check "Valid Architectures" in Build Settings

## Issue: Missing Info.plist Keys

### Problem
App crashes or permissions not working.

### Solution
Add required keys to `Info.plist`:
```xml
<key>NSCameraUsageDescription</key>
<string>Camera access required</string>
<key>NSMicrophoneUsageDescription</key>
<string>Microphone access required</string>
```

## Issue: Minimum iOS Version

### Problem
Error about iOS version compatibility.

### Solution
Set minimum iOS version to 11.0 or higher:
- In Xcode: Deployment Target > iOS 11.0
- In Info.plist: `MinimumOSVersion` = 11.0



---

<!-- Source: unity-project-setup/build-settings.md -->

# Build Settings (Android / iOS)

Configure Unity build settings for React Native integration.

## Android Build Settings

1. Go to **File > Build Settings**
2. Select **Android** platform
3. Click **Switch Platform** if not already on Android
4. Configure:
   - **Scripting Backend**: IL2CPP
   - **Target API Level**: API Level 21 or higher
   - **Minimum API Level**: API Level 21
   - **Target Architectures**: ARM64 (required), ARMv7 (optional)

### Additional Android Settings

- **Compression Method**: Use LZ4 or Disabled for faster loading
- **Split Application Binary**: Disabled (recommended)
- **Export Project**: Enabled (important for React Native)

## iOS Build Settings

1. Go to **File > Build Settings**
2. Select **iOS** platform
3. Click **Switch Platform** if not already on iOS
4. Configure:
   - **Scripting Backend**: IL2CPP
   - **Target minimum iOS Version**: 11.0 or higher
   - **Architecture**: ARM64

### Additional iOS Settings

- **Requires ARKit support**: Based on your project needs
- **Camera Usage Description**: Required if using camera
- **Location Usage Description**: Required if using location services



---

<!-- Source: unity-project-setup/exporting-unity-build.md -->

# Exporting Unity Build

Export your Unity project for React Native integration.

## Android Export

1. In Unity, go to **File > Build Settings**
2. Select **Android** platform
3. Click **Export** (not Build)
4. Choose export location:
   - Recommended: `your-react-native-project/android/`
5. Unity will create a `unityLibrary` folder
6. The exported folder should contain:
   - `unityLibrary/` directory with all Unity Android files
   - `build.gradle` files
   - Native libraries and resources

## iOS Export

1. In Unity, go to **File > Build Settings**
2. Select **iOS** platform
3. Click **Build** (or Build and Run)
4. Choose a build folder (e.g., `ios-build/`)
5. Unity will generate an Xcode project
6. Build the Xcode project to generate `UnityFramework.framework`
7. Copy `UnityFramework.framework` to:
   - `your-react-native-project/ios/`

## Post-Export Checklist

- [ ] Android: Verify `unityLibrary` folder is in `android/` directory
- [ ] iOS: Verify `UnityFramework.framework` is in `ios/` directory
- [ ] Check that all required native libraries are included
- [ ] Verify StreamingAssets folder is included (if used)



---

<!-- Source: unity-project-setup/preparing-unity-project.md -->

# Preparing the Unity Project

Before exporting your Unity project for React Native integration, you need to prepare it properly.

## Unity Version

Ensure you're using Unity 2020.3 LTS or later. This is required for proper React Native integration.

## Project Settings

1. Open your Unity project
2. Go to **Edit > Project Settings**
3. Configure the following:

### Player Settings
- Set appropriate **Company Name** and **Product Name**
- Configure **Bundle Identifier** (for iOS) and **Package Name** (for Android)
- Set minimum API levels:
  - Android: API Level 21 (Android 5.0) or higher
  - iOS: iOS 11.0 or higher

### Graphics Settings
- Configure graphics API settings based on your target platforms
- Set appropriate quality settings

## Scripting Backend

- Use **IL2CPP** for both Android and iOS builds
- This ensures better performance and compatibility



---

<!-- Source: versioning/breaking-changes.md -->

# Breaking Changes

Documentation of breaking changes between versions.

## Version History

### Major Version Updates

Breaking changes are typically introduced in major version updates. Always review the changelog before updating to a new major version.

## Common Breaking Changes

### API Changes

If the API changes between versions:

1. **Review Migration Guide**: Check for migration documentation
2. **Update Imports**: Update import statements if needed
3. **Update Usage**: Update component usage to match new API
4. **Test Thoroughly**: Test all Unity integration points

### Native Module Changes

If native modules change:

1. **Update Native Code**: May require native code updates
2. **Rebuild Projects**: Clean and rebuild Android/iOS projects
3. **Update Dependencies**: Update native dependencies
4. **Check Compatibility**: Verify platform compatibility

### Build Configuration Changes

If build configuration changes:

1. **Update Gradle Files**: Update Android Gradle configuration
2. **Update Podfile**: Update iOS CocoaPods configuration
3. **Update Xcode Settings**: Update Xcode project settings
4. **Review Documentation**: Check updated setup instructions

## Migration Checklist

When updating to a new major version:

- [ ] Review changelog and breaking changes
- [ ] Update package version
- [ ] Review migration guide (if available)
- [ ] Update code to match new API
- [ ] Update native configurations
- [ ] Test on Android
- [ ] Test on iOS
- [ ] Update documentation references
- [ ] Test all Unity communication
- [ ] Verify lifecycle management

## Getting Help

If you encounter issues after updating:

1. Check the [GitHub Issues](https://github.com/azesmway/react-native-unity/issues)
2. Review the migration guide
3. Check release notes for known issues
4. Open an issue with details about your setup

## Version-Specific Notes

Check the package's GitHub releases for version-specific breaking changes and migration instructions.



---

<!-- Source: versioning/migration-notes.md -->

# Migration Notes

Migration guides for updating between versions.

## General Migration Steps

### 1. Backup Your Project

Before migrating, ensure you have:
- Committed all changes to version control
- Created a backup branch
- Documented current configuration

### 2. Review Changes

- Read the changelog for the target version
- Review breaking changes documentation
- Check migration guide (if available)

### 3. Update Dependencies

```bash
# Update the package
npm install @azesmway/react-native-unity@latest

# Update iOS pods
cd ios && pod install && cd ..
```

### 4. Update Code

Update your code to match the new API:

```typescript
// Review and update imports
import UnityView from '@azesmway/react-native-unity';

// Update component usage if API changed
<UnityView
  // Update props if changed
  onUnityMessage={handleMessage}
/>
```

### 5. Update Native Configuration

#### Android

- Review and update `build.gradle` files
- Update `settings.gradle` if needed
- Sync Gradle files

#### iOS

- Review and update `Podfile`
- Update Xcode project settings if needed
- Run `pod install`

### 6. Test Thoroughly

- Test Unity integration
- Test communication (RN ↔ Unity)
- Test lifecycle management
- Test on both platforms

## Common Migration Scenarios

### Updating React Native Version

When updating React Native:

1. Check package compatibility
2. Update React Native first
3. Then update @azesmway/react-native-unity
4. Update native configurations
5. Test thoroughly

### Updating Unity Version

When updating Unity:

1. Check Unity version compatibility
2. Re-export Unity build with new version
3. Replace Unity builds in project
4. Update native configurations if needed
5. Test thoroughly

### New Architecture Migration

If migrating to React Native's New Architecture:

1. Ensure package version supports New Architecture
2. Enable New Architecture in project
3. Update native code if needed
4. Test all functionality
5. Review performance

## Troubleshooting Migration

### Build Errors

If you encounter build errors:

1. Clean build folders
2. Clear caches (npm, pods, gradle)
3. Reinstall dependencies
4. Rebuild projects

### Runtime Errors

If you encounter runtime errors:

1. Check console logs
2. Verify Unity builds are correct
3. Check native configurations
4. Review API usage

### Communication Issues

If communication breaks:

1. Verify message format hasn't changed
2. Check GameObject/method names
3. Review callback signatures
4. Test with simple messages first

## Getting Help

If you need help with migration:

1. Check GitHub issues for similar problems
2. Review documentation
3. Check example projects
4. Open an issue with:
   - Current version
   - Target version
   - Error messages
   - Steps to reproduce



---

<!-- Source: versioning/updates.md -->

# Updates

Version history and update information for @azesmway/react-native-unity.

## Latest Version

Check the [NPM package](https://www.npmjs.com/package/@azesmway/react-native-unity) for the latest version.

## Update Process

### Updating the Package

```bash
npm update @azesmway/react-native-unity
# or
yarn upgrade @azesmway/react-native-unity
```

### Post-Update Steps

1. **iOS**: Run pod install
   ```bash
   cd ios && pod install && cd ..
   ```

2. **Android**: Sync Gradle files
   - Open Android Studio
   - Sync project with Gradle files

3. **Rebuild**: Clean and rebuild native projects
   ```bash
   # Android
   cd android && ./gradlew clean && cd ..
   
   # iOS
   # Clean in Xcode: Product > Clean Build Folder
   ```

## Version Compatibility

| Package Version | React Native | Unity Version | Notes |
|----------------|--------------|---------------|-------|
| Latest         | 0.60+        | 2020.3 LTS+   | Stable |
| Latest         | 0.70+        | 2020.3 LTS+   | Stable |
| Latest         | 0.72+        | 2020.3 LTS+   | New Architecture support |

## Checking Your Version

```bash
npm list @azesmway/react-native-unity
```

## Update Notifications

- Check the [GitHub repository](https://github.com/azesmway/react-native-unity) for releases
- Subscribe to release notifications
- Review changelog before updating

## Staying Updated

1. Regularly check for updates
2. Review breaking changes before updating
3. Test updates in development first
4. Keep dependencies updated

