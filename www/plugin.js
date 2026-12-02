"use strict";
var IdentixiaFaceSdkModule = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // dist/esm/index.js
  var index_exports = {};
  __export(index_exports, {
    IdentixiaFaceSdk: () => IdentixiaFaceSdk,
    default: () => index_default
  });
  async function invoke(method, params) {
    return new Promise((resolve, reject) => {
      cordova.exec((raw) => {
        if (raw && typeof raw === "object" && raw !== null && "value" in raw) {
          resolve(raw.value);
        } else {
          resolve(raw);
        }
      }, (err) => reject(new Error(err ?? `Cordova ${method} failed`)), "IdentixiaFaceSdk", "call", [{ method, params: params ?? {} }]);
    });
  }
  var IdentixiaFaceSdk = {
    initialize: (licenseKey = "", threadCount = 0) => invoke("initialize", { licenseKey, threadCount }),
    close: () => invoke("close"),
    getStatus: () => invoke("getStatus"),
    getLicense: () => invoke("getLicense"),
    getCapabilities: () => invoke("getCapabilities"),
    getVersionInfo: () => invoke("getVersionInfo"),
    getMachineCode: () => invoke("getMachineCode"),
    detect: (imageBase64, options) => invoke("detect", { imageBase64, options: options ? JSON.stringify(options) : void 0 }),
    detectLargest: (imageBase64, options) => invoke("detectLargest", { imageBase64, options: options ? JSON.stringify(options) : void 0 }),
    extractTemplate: (imageBase64, faceIndex = 0, options) => invoke("extractTemplate", {
      imageBase64,
      faceIndex,
      options: options ? JSON.stringify(options) : void 0
    }),
    compare: (probeTemplate, referenceTemplate) => invoke("compare", { probeTemplate, referenceTemplate }),
    verify: (probeImageBase64, referenceTemplate, matchThreshold = 0.8) => invoke("verify", { probeImageBase64, referenceTemplate, matchThreshold }),
    checkLiveness: (imageBase64) => invoke("checkLiveness", { imageBase64 }),
    idvCheck: (probeImageBase64, referenceTemplate, requireLiveness = true, matchThreshold = 0.8) => invoke("idvCheck", {
      probeImageBase64,
      referenceTemplate,
      requireLiveness,
      matchThreshold
    }),
    identify: (probeImageBase64, gallery, matchThreshold = 0.8, maxCandidates = 5) => invoke("identify", {
      probeImageBase64,
      gallery: JSON.stringify(gallery),
      matchThreshold,
      maxCandidates
    }),
    activeLivenessStart: (policy) => invoke("activeLivenessStart", policy ? { policy: JSON.stringify(policy) } : {}),
    activeLivenessSubmitFrame: (sessionId, imageBase64) => invoke("activeLivenessSubmitFrame", { sessionId, imageBase64 }),
    activeLivenessCancel: (sessionId) => invoke("activeLivenessCancel", { sessionId }),
    activeLivenessGetState: (sessionId) => invoke("activeLivenessGetState", { sessionId }),
    activeLivenessGetResult: (sessionId) => invoke("activeLivenessGetResult", { sessionId }),
    trackerCreate: () => invoke("trackerCreate"),
    trackerFeed: (trackerId, imageBase64) => invoke("trackerFeed", { trackerId, imageBase64 }),
    trackerSetName: (trackerId, trackId, name) => invoke("trackerSetName", { trackerId, trackId, name }),
    trackerName: (trackerId, trackId) => invoke("trackerName", { trackerId, trackId }),
    trackerLock: (trackerId, trackId) => invoke("trackerLock", { trackerId, trackId }),
    trackerUnlock: (trackerId, trackId) => invoke("trackerUnlock", { trackerId, trackId }),
    trackerPurge: (trackerId, trackId) => invoke("trackerPurge", { trackerId, trackId }),
    trackerTemplateFor: (trackerId, trackId) => invoke("trackerTemplateFor", { trackerId, trackId }),
    trackerMatch: (trackerId, template, threshold = 0.8, maxCount = 5) => invoke("trackerMatch", { trackerId, template, threshold, maxCount }),
    trackerSave: (trackerId, filePath) => invoke("trackerSave", { trackerId, filePath }),
    trackerLoad: (trackerId, filePath) => invoke("trackerLoad", { trackerId, filePath }),
    trackerClose: (trackerId) => invoke("trackerClose", { trackerId })
  };
  var index_default = IdentixiaFaceSdk;
  return __toCommonJS(index_exports);
})();

var IdentixiaFaceSdk = IdentixiaFaceSdkModule.IdentixiaFaceSdk || IdentixiaFaceSdkModule.default;
module.exports = IdentixiaFaceSdk;
