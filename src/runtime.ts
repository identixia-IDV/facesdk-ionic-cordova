import type { SdkStatusName } from './types';

export function parseGalleryEntry(id: string, templateB64: string) {
  return { id, templateB64 };
}

export function statusLabel(name: SdkStatusName): string {
  switch (name) {
    case 'ready':
      return 'Engine ready';
    case 'initializing':
      return 'Starting engine';
    case 'licenseProblem':
      return 'Licence problem';
    case 'failed':
      return 'Engine failed';
    default:
      return 'Not initialized';
  }
}

export const DEMO_LICENSE_ANDROID = 'DEMO-ANDROID-FACE-SDK-1.3';
export const DEMO_LICENSE_IOS = 'DEMO-IOS-FACE-SDK-1.3';
