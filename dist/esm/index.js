async function invoke(method, params) {
    return new Promise((resolve, reject) => {
        cordova.exec((raw) => {
            if (raw && typeof raw === 'object' && raw !== null && 'value' in raw) {
                resolve(raw.value);
            }
            else {
                resolve(raw);
            }
        }, (err) => reject(new Error(err ?? `Cordova ${method} failed`)), 'IdentixiaFaceSdk', 'call', [{ method, params: params ?? {} }]);
    });
}
/** Identixia Face LX 1.3.0 — same surface as Flutter / React Native / Capacitor. */
export const IdentixiaFaceSdk = {
    initialize: (licenseKey = '', threadCount = 0) => invoke('initialize', { licenseKey, threadCount }),
    close: () => invoke('close'),
    getStatus: () => invoke('getStatus'),
    getLicense: () => invoke('getLicense'),
    getCapabilities: () => invoke('getCapabilities'),
    getVersionInfo: () => invoke('getVersionInfo'),
    getMachineCode: () => invoke('getMachineCode'),
    detect: (imageBase64, options) => invoke('detect', { imageBase64, options: options ? JSON.stringify(options) : undefined }),
    detectLargest: (imageBase64, options) => invoke('detectLargest', { imageBase64, options: options ? JSON.stringify(options) : undefined }),
    extractTemplate: (imageBase64, faceIndex = 0, options) => invoke('extractTemplate', {
        imageBase64,
        faceIndex,
        options: options ? JSON.stringify(options) : undefined,
    }),
    compare: (probeTemplate, referenceTemplate) => invoke('compare', { probeTemplate, referenceTemplate }),
    verify: (probeImageBase64, referenceTemplate, matchThreshold = 0.80) => invoke('verify', { probeImageBase64, referenceTemplate, matchThreshold }),
    checkLiveness: (imageBase64) => invoke('checkLiveness', { imageBase64 }),
    idvCheck: (probeImageBase64, referenceTemplate, requireLiveness = true, matchThreshold = 0.80) => invoke('idvCheck', {
        probeImageBase64,
        referenceTemplate,
        requireLiveness,
        matchThreshold,
    }),
    identify: (probeImageBase64, gallery, matchThreshold = 0.80, maxCandidates = 5) => invoke('identify', {
        probeImageBase64,
        gallery: JSON.stringify(gallery),
        matchThreshold,
        maxCandidates,
    }),
    activeLivenessStart: (policy) => invoke('activeLivenessStart', policy ? { policy: JSON.stringify(policy) } : {}),
    activeLivenessSubmitFrame: (sessionId, imageBase64) => invoke('activeLivenessSubmitFrame', { sessionId, imageBase64 }),
    activeLivenessCancel: (sessionId) => invoke('activeLivenessCancel', { sessionId }),
    activeLivenessGetState: (sessionId) => invoke('activeLivenessGetState', { sessionId }),
    activeLivenessGetResult: (sessionId) => invoke('activeLivenessGetResult', { sessionId }),
    trackerCreate: () => invoke('trackerCreate'),
    trackerFeed: (trackerId, imageBase64) => invoke('trackerFeed', { trackerId, imageBase64 }),
    trackerSetName: (trackerId, trackId, name) => invoke('trackerSetName', { trackerId, trackId, name }),
    trackerName: (trackerId, trackId) => invoke('trackerName', { trackerId, trackId }),
    trackerLock: (trackerId, trackId) => invoke('trackerLock', { trackerId, trackId }),
    trackerUnlock: (trackerId, trackId) => invoke('trackerUnlock', { trackerId, trackId }),
    trackerPurge: (trackerId, trackId) => invoke('trackerPurge', { trackerId, trackId }),
    trackerTemplateFor: (trackerId, trackId) => invoke('trackerTemplateFor', { trackerId, trackId }),
    trackerMatch: (trackerId, template, threshold = 0.8, maxCount = 5) => invoke('trackerMatch', { trackerId, template, threshold, maxCount }),
    trackerSave: (trackerId, filePath) => invoke('trackerSave', { trackerId, filePath }),
    trackerLoad: (trackerId, filePath) => invoke('trackerLoad', { trackerId, filePath }),
    trackerClose: (trackerId) => invoke('trackerClose', { trackerId }),
};
export default IdentixiaFaceSdk;
