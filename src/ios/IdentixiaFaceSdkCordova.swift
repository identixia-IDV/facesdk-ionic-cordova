import Foundation

/// Cordova plugin entry — dispatches to the shared Face SDK engine host.
@objc(IdentixiaFaceSdkCordova)
public class IdentixiaFaceSdkCordova: CDVPlugin {
  private let engine = IdentixiaFaceSdkEngine()
  private let queue = DispatchQueue(label: "com.identixia.facesdk.cordova", qos: .userInitiated)

  @objc(call:)
  func call(_ command: CDVInvokedUrlCommand) {
    let method = command.arguments[0] as? String ?? ""
    let params = command.arguments[1] as? [String: Any] ?? [:]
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
}
