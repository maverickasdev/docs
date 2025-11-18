---
sidebar_position: 1
---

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

