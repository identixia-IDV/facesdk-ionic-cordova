import Foundation
import IdentixiaFaceUI

/// Cordova plugin entry — dispatches to the shared Face SDK engine host.
@objc(IdentixiaFaceSdkCordova)
public class IdentixiaFaceSdkCordova: CDVPlugin {
  private let engine = IdentixiaFaceSdkEngine()
  private let queue = DispatchQueue(label: "com.identixia.facesdk.cordova", qos: .userInitiated)

  @objc(call:)
  func call(_ command: CDVInvokedUrlCommand) {
    let method = command.arguments[0] as? String ?? ""
    let params = command.arguments[1] as? [String: Any] ?? [:]

    // A ready-made UI flow is presented on the main actor and reports back later.
    if Self.flowMethods.contains(method) {
      Task { @MainActor in
        FaceFlowPresenter.present(
          flow: Self.flowName(method),
          argsJSON: Self.encodeArgs(params)
        ) { json in
          let result = CDVPluginResult(
            status: .ok,
            messageAs: ["value": Self.inlineCapturedImage(json)]
          )
          self.commandDelegate.send(result, callbackId: command.callbackId)
        }
      }
      return
    }

    queue.async {
      do {
        let out = try self.engine.invoke(method: method, arguments: params)
        let pluginResult: CDVPluginResult
        if let map = out as? [String: Any] {
          pluginResult = CDVPluginResult(status: .ok, messageAs: map)
        } else if let list = out as? [Any] {
          pluginResult = CDVPluginResult(status: .ok, messageAs: ["value": list])
        } else if let s = out as? String {
          pluginResult = CDVPluginResult(status: .ok, messageAs: s)
        } else if let n = out as? Double {
          pluginResult = CDVPluginResult(status: .ok, messageAs: n)
        } else if let b = out as? Bool {
          pluginResult = CDVPluginResult(status: .ok, messageAs: b)
        } else if out == nil {
          pluginResult = CDVPluginResult(status: .ok)
        } else {
          pluginResult = CDVPluginResult(status: .ok, messageAs: ["value": "\(out!)"])
        }
        self.commandDelegate.send(pluginResult, callbackId: command.callbackId)
      } catch {
        let pluginResult = CDVPluginResult(status: .error, messageAs: error.localizedDescription)
        self.commandDelegate.send(pluginResult, callbackId: command.callbackId)
      }
    }
  }

  // ---- ready-made native UI flows ---------------------------------------

  private static let flowMethods: Set<String> = [
    "startCaptureFlow",
    "startLivenessFlow",
    "startActiveLivenessFlow",
    "startVerificationFlow",
  ]

  private static func flowName(_ method: String) -> String {
    switch method {
    case "startLivenessFlow": return FaceFlowPresenter.liveness
    case "startActiveLivenessFlow": return FaceFlowPresenter.activeLiveness
    case "startVerificationFlow": return FaceFlowPresenter.verification
    default: return FaceFlowPresenter.capture
    }
  }

  private static func encodeArgs(_ args: [String: Any]) -> String? {
    guard
      let data = try? JSONSerialization.data(withJSONObject: args),
      let json = String(data: data, encoding: .utf8)
    else { return nil }
    return json
  }

  /// The capture flow hands back a file path so a full-resolution frame never crosses the
  /// bridge as a string. The web layer wants bytes, so swap it for base64 and drop the file.
  private static func inlineCapturedImage(_ json: String) -> String {
    guard
      let data = json.data(using: .utf8),
      var object = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
      var value = object["value"] as? [String: Any],
      let path = value["imagePath"] as? String,
      let bytes = FileManager.default.contents(atPath: path)
    else { return json }

    value["imageBase64"] = bytes.base64EncodedString()
    value.removeValue(forKey: "imagePath")
    try? FileManager.default.removeItem(atPath: path)
    object["value"] = value

    guard
      let out = try? JSONSerialization.data(withJSONObject: object),
      let encoded = String(data: out, encoding: .utf8)
    else { return json }
    return encoded
  }
}
