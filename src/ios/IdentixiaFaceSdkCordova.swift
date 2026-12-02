// Cordova iOS entry — mirror IdentixiaFaceSdkPlugin method surface against IdentixiaFaceEngine 1.3.0
import Foundation
import IdentixiaFaceEngine

@objc(IdentixiaFaceSdkCordova) class IdentixiaFaceSdkCordova: CDVPlugin {
  @objc(initialize:) func initialize(command: CDVInvokedUrlCommand) {
    let key = command.arguments[0] as? [String: Any] ?? [:]
  }
}
