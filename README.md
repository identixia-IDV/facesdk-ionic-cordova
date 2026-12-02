# identixia-facesdk-cordova 1.3.0-beta.2

Identixia **Face LX 1.3.0-beta.2** Cordova plugin (`plugin.xml` at package root). Same JS API as Flutter / React Native.

## Install

```bash
cordova plugin add /path/to/facesdk-ionic-cordova
# or from npm when published:
# cordova plugin add identixia-facesdk-cordova@1.3.0-beta.2
```

### Android

`build-extras.gradle` pulls `com.identixia:facesdk-bom:1.3.0` and `facesdk-engine`. Configure GitHub Packages credentials for `facesdk-android`.

### iOS

Face LX is **SPM-only** (not CocoaPods). In the Cordova/Xcode host app add:

```text
https://github.com/identixia-IDV/facesdk-ios.git  from: 1.3.0
product: IdentixiaFaceEngine
```

Physical arm64 device.

## TypeScript

```bash
npm install
npm run build
```

Import `identixia-facesdk-cordova` in your Ionic app; native entry is `IdentixiaFaceSdk.call(method, params)`.

## Push

```bash
git init
git remote add origin https://github.com/identixia-IDV/facesdk-ionic-cordova.git
git add .
git commit -m "Face LX 1.3.0-beta.2 Ionic Cordova bindings"
git push -u origin main
git tag v1.3.0-beta.2 && git push origin v1.3.0-beta.2
```
