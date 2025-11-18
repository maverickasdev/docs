---
sidebar_position: 1
---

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

