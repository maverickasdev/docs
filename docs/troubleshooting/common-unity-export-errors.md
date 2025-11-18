---
sidebar_position: 4
---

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

