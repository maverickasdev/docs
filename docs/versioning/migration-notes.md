---
sidebar_position: 3
---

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

