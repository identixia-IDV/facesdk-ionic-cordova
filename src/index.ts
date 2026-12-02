declare const cordova: {
  exec: (
    success: (r: unknown) => void,
    error: (e: string) => void,
    service: string,
    action: string,
    args: unknown[],
  ) => void;
};

async function invoke<T = unknown>(
  method: string,
  params?: Record<string, unknown>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    cordova.exec(
      (raw) => {
        if (raw && typeof raw === 'object' && raw !== null && 'value' in raw) {
          resolve((raw as { value: T }).value);
        } else {
          resolve(raw as T);
        }
      },
      (err) => reject(new Error(err ?? `Cordova ${method} failed`)),
      'IdentixiaFaceSdk',
      'call',
      [{ method, params: params ?? {} }],
    );
  });
}

/** Identixia Face SDK 1.3.0 — same surface as Flutter / React Native / Capacitor. */
export const IdentixiaFaceSdk = {
  initialize: (licenseKey = '', threadCount = 0) =>
    invoke('initialize', { licenseKey, threadCount }),

  close: () => invoke('close'),

  getStatus: () => invoke<Record<string, unknown>>('getStatus'),
  getLicense: () => invoke<Record<string, unknown>>('getLicense'),
  getCapabilities: () => invoke<Record<string, unknown>>('getCapabilities'),
  getVersionInfo: () => invoke<Record<string, unknown>>('getVersionInfo'),
  getMachineCode: () => invoke<string>('getMachineCode'),

  detect: (imageBase64: string, options?: Record<string, unknown>) =>
    invoke('detect', { imageBase64, options: options ? JSON.stringify(options) : undefined }),

  detectLargest: (imageBase64: string, options?: Record<string, unknown>) =>
    invoke('detectLargest', { imageBase64, options: options ? JSON.stringify(options) : undefined }),

  extractTemplate: (imageBase64: string, faceIndex = 0, options?: Record<string, unknown>) =>
    invoke<string>('extractTemplate', {
      imageBase64,
      faceIndex,
      options: options ? JSON.stringify(options) : undefined,
    }),

  compare: (probeTemplate: string, referenceTemplate: string) =>
    invoke<number>('compare', { probeTemplate, referenceTemplate }),

  verify: (probeImageBase64: string, referenceTemplate: string, matchThreshold = 0.80) =>
    invoke('verify', { probeImageBase64, referenceTemplate, matchThreshold }),

  checkLiveness: (imageBase64: string) => invoke('checkLiveness', { imageBase64 }),

  idvCheck: (
    probeImageBase64: string,
    referenceTemplate: string,
    requireLiveness = true,
    matchThreshold = 0.80,
  ) =>
    invoke('idvCheck', {
      probeImageBase64,
      referenceTemplate,
      requireLiveness,
      matchThreshold,
    }),

  identify: (
    probeImageBase64: string,
    gallery: unknown[],
    matchThreshold = 0.80,
    maxCandidates = 5,
  ) =>
    invoke('identify', {
      probeImageBase64,
      gallery: JSON.stringify(gallery),
      matchThreshold,
      maxCandidates,
    }),

  activeLivenessStart: (policy?: Record<string, unknown>) =>
    invoke<string>('activeLivenessStart', policy ? { policy: JSON.stringify(policy) } : {}),

  activeLivenessSubmitFrame: (sessionId: string, imageBase64: string) =>
    invoke('activeLivenessSubmitFrame', { sessionId, imageBase64 }),

  activeLivenessCancel: (sessionId: string) =>
    invoke('activeLivenessCancel', { sessionId }),

  activeLivenessGetState: (sessionId: string) =>
    invoke('activeLivenessGetState', { sessionId }),

  activeLivenessGetResult: (sessionId: string) =>
    invoke('activeLivenessGetResult', { sessionId }),

  trackerCreate: () => invoke<string>('trackerCreate'),

  trackerFeed: (trackerId: string, imageBase64: string) =>
    invoke('trackerFeed', { trackerId, imageBase64 }),

  trackerSetName: (trackerId: string, trackId: number, name: string) =>
    invoke('trackerSetName', { trackerId, trackId, name }),

  trackerName: (trackerId: string, trackId: number) =>
    invoke<string>('trackerName', { trackerId, trackId }),

  trackerLock: (trackerId: string, trackId: number) =>
    invoke('trackerLock', { trackerId, trackId }),

  trackerUnlock: (trackerId: string, trackId: number) =>
    invoke('trackerUnlock', { trackerId, trackId }),

  trackerPurge: (trackerId: string, trackId: number) =>
    invoke('trackerPurge', { trackerId, trackId }),

  trackerTemplateFor: (trackerId: string, trackId: number) =>
    invoke<string>('trackerTemplateFor', { trackerId, trackId }),

  trackerMatch: (trackerId: string, template: string, threshold = 0.8, maxCount = 5) =>
    invoke('trackerMatch', { trackerId, template, threshold, maxCount }),

  trackerSave: (trackerId: string, filePath: string) =>
    invoke<boolean>('trackerSave', { trackerId, filePath }),

  trackerLoad: (trackerId: string, filePath: string) =>
    invoke<number>('trackerLoad', { trackerId, filePath }),

  trackerClose: (trackerId: string) => invoke('trackerClose', { trackerId }),
};

export default IdentixiaFaceSdk;