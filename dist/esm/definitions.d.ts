import type { ActiveLivenessResultJson, ActiveLivenessStateJson, ComparisonJson, FaceObservationJson, FaceSdkConfig, IdentifyJson, LicenseInfo, LivenessJson, SdkCapabilities, SdkStatus, SdkVersionInfo, TemplateJson, TrackMatchJson, TrackedFaceJson, VerificationJson } from './types';
export interface IdentixiaFaceSdkPlugin {
    initialize(options: FaceSdkConfig): Promise<SdkStatus>;
    resume(): Promise<SdkStatus>;
    close(): Promise<SdkStatus>;
    getStatus(): Promise<SdkStatus>;
    getLicense(): Promise<LicenseInfo>;
    refreshLicense(): Promise<LicenseInfo>;
    getCapabilities(): Promise<SdkCapabilities>;
    getVersionInfo(): Promise<SdkVersionInfo>;
    getMachineCode(): Promise<{
        value: string;
    }>;
    warmUp(): Promise<void>;
    detect(options: {
        image: string;
        optionsJson?: string;
    }): Promise<{
        faces: FaceObservationJson[];
        report?: string;
    }>;
    detectLargest(options: {
        image: string;
        optionsJson?: string;
    }): Promise<{
        face: FaceObservationJson | null;
        report?: string;
    }>;
    extractTemplate(options: {
        image: string;
        faceJson?: string;
        optionsJson?: string;
    }): Promise<{
        template: TemplateJson;
        report: string;
    }>;
    compare(options: {
        probeB64: string;
        referenceB64: string;
        threshold?: number;
        policyId?: string;
    }): Promise<ComparisonJson>;
    verify(options: {
        image: string;
        templateB64: string;
        threshold?: number;
        policyId?: string;
    }): Promise<VerificationJson>;
    verifyPair(options: {
        probeImage: string;
        referenceImage: string;
        threshold?: number;
        policyId?: string;
    }): Promise<VerificationJson>;
    checkLiveness(options: {
        image: string;
        threshold?: number;
        policyId?: string;
    }): Promise<LivenessJson>;
    idvCheck(options: {
        idImage: string;
        selfieImage: string;
        matchThreshold?: number;
        livenessThreshold?: number;
        policyId?: string;
    }): Promise<{
        passed: boolean;
        report: string;
        detailJson: string;
    }>;
    identify(options: {
        probeB64: string;
        galleryJson: string;
        threshold?: number;
        maxResults?: number;
    }): Promise<IdentifyJson>;
    activeLivenessCreate(options?: {
        policyJson?: string;
    }): Promise<{
        handle: string;
    }>;
    activeLivenessReset(options: {
        handle: string;
    }): Promise<ActiveLivenessStateJson>;
    activeLivenessSubmit(options: {
        handle: string;
        image: string;
    }): Promise<ActiveLivenessStateJson>;
    activeLivenessCancel(options: {
        handle: string;
    }): Promise<ActiveLivenessStateJson>;
    activeLivenessGetState(options: {
        handle: string;
    }): Promise<ActiveLivenessStateJson>;
    activeLivenessGetResult(options: {
        handle: string;
    }): Promise<ActiveLivenessResultJson>;
    activeLivenessClose(options: {
        handle: string;
    }): Promise<void>;
    trackerCreate(): Promise<{
        handle: string;
    }>;
    trackerFeed(options: {
        handle: string;
        image: string;
    }): Promise<{
        faces: TrackedFaceJson[];
        feedMs: number;
    }>;
    trackerSetName(options: {
        handle: string;
        trackId: number;
        name: string;
    }): Promise<void>;
    trackerLock(options: {
        handle: string;
        trackId: number;
    }): Promise<void>;
    trackerUnlock(options: {
        handle: string;
        trackId: number;
    }): Promise<void>;
    trackerPurge(options: {
        handle: string;
        trackId: number;
    }): Promise<void>;
    trackerMatch(options: {
        handle: string;
        templateB64: string;
        threshold?: number;
    }): Promise<{
        candidates: TrackMatchJson[];
    }>;
    trackerTemplateFor(options: {
        handle: string;
        trackId: number;
    }): Promise<{
        template: TemplateJson | null;
    }>;
    trackerSave(options: {
        handle: string;
        path: string;
    }): Promise<void>;
    trackerLoad(options: {
        path: string;
    }): Promise<{
        handle: string;
    }>;
    trackerClose(options: {
        handle: string;
    }): Promise<void>;
}
//# sourceMappingURL=definitions.d.ts.map