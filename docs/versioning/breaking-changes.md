---
sidebar_position: 2
---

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

