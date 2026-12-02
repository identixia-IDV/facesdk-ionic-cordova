/** Face LX 1.3.0 — shared TypeScript types for Capacitor and Cordova. */
export type ImageInput = string;
export type SdkStatusName = 'notInitialized' | 'initializing' | 'ready' | 'licenseProblem' | 'failed';
export interface SdkStatus {
    status: SdkStatusName;
    lastError: string;
    describe: string;
}
export interface LicenseInfo {
    licensed: boolean;
    level: number;
    levelName: string;
    recognition: boolean;
    liveness: boolean;
    label: string;
    summary: string;
}
export interface SdkCapabilities {
    detection: boolean;
    recognition: boolean;
    passiveLiveness: boolean;
    tracking: boolean;
    activeLiveness: boolean;
}
export interface SdkVersionInfo {
    sdkVersion: string;
    modelId: string;
    templateFormatVersion: number;
    templateSizeBytes: number;
}
export interface FaceSdkConfig {
    licenseKey?: string;
    threadCount?: number;
}
export interface DetectOptionsJson {
    wantLiveness?: boolean;
    wantQuality?: boolean;
    wantPose?: boolean;
    wantDemographics?: boolean;
    wantExpression?: boolean;
    wantLandmarks?: boolean;
}
export interface FaceObservationJson {
    left: number;
    top: number;
    right: number;
    bottom: number;
    detectionConfidence: number;
    yaw?: number;
    pitch?: number;
    roll?: number;
    age?: number;
    genderLabel?: string;
    livenessScore?: number;
    qualityScore?: number;
    landmarks?: number[];
}
export interface CallReportJson {
    function: string;
    headline: string;
    success: boolean;
    finishedAt: number;
    steps: Array<{
        name: string;
        ms: number;
        detail: string;
        ok: boolean;
    }>;
}
export interface TemplateJson {
    base64: string;
    modelId: string;
    formatVersion: number;
    size: number;
}
export interface ComparisonJson {
    decision: string;
    similarityScore: number;
    appliedThreshold: number;
    policyId: string;
    matched: boolean;
    report: CallReportJson;
}
export interface VerificationJson extends ComparisonJson {
    qualityIssues?: string[];
}
export interface LivenessJson {
    decision: string;
    score: number;
    live: boolean;
    report: CallReportJson;
}
export interface IdentifyCandidateJson {
    id: string;
    similarity: number;
}
export interface IdentifyJson {
    candidates: IdentifyCandidateJson[];
    report: CallReportJson;
}
export interface ActiveLivenessStateJson {
    phase: string;
    stepIndex: number;
    stepCount: number;
    prompt: string;
    finished: boolean;
    passed: boolean;
    failure: string;
}
export interface ActiveLivenessResultJson {
    passed: boolean;
    failure: string;
    report: CallReportJson;
    state: ActiveLivenessStateJson;
}
export interface TrackedFaceJson {
    trackId: number;
    name: string;
    left: number;
    top: number;
    right: number;
    bottom: number;
    detectionConfidence: number;
    locked: boolean;
}
export interface TrackMatchJson {
    trackId: number;
    similarity: number;
}
//# sourceMappingURL=types.d.ts.map