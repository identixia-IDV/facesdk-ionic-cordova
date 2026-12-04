# identixia-facesdk-cordova 1.3.0-beta.7

Cordova **bindings only** for Identixia Face SDK. Engine binaries and Swift engine sources live in `facesdk-android` / `facesdk-ios`, not here.

| Layer | Package |
| --- | --- |
| Android | `build-extras.gradle` → `facesdk-bom:1.3.0` + `facesdk-engine` |
| iOS | Host app adds SPM `facesdk-ios` **1.3.0** → `IdentixiaFaceEngine` |
| This binder | bridge Swift/Kotlin + JS **1.3.0-beta.7** |

## Install

```bash
cordova plugin add https://github.com/identixia-IDV/facesdk-ionic-cordova.git#v1.3.0-beta.7
```

Or npm:

```json
"identixia-facesdk-cordova": "github:identixia-IDV/facesdk-ionic-cordova#v1.3.0-beta.7"
```

### iOS

Face SDK is **SPM-only**. In the Cordova/Xcode host app add:

```text
https://github.com/identixia-IDV/facesdk-ios.git  from: 1.3.0
product: IdentixiaFaceEngine
```

Physical **arm64** device.

## Demo

[face-recognition-liveness-sdk-ionic-cordova](https://github.com/identixia-IDV/face-recognition-liveness-sdk-ionic-cordova)
