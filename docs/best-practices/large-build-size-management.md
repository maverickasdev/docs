---
sidebar_position: 3
---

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

