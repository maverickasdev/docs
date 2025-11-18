---
sidebar_position: 2
---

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

