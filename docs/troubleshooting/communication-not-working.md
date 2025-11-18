---
sidebar_position: 3
---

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

