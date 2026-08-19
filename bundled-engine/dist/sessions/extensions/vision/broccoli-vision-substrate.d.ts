/**
 * broccoli-vision-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for multimodal media blobs,
 * inspection history, and generated image artifacts.
 */
import type { ImageGenerationResult, VisionSessionState, VisionWorkspaceSnapshot, VisualInspectionResult } from "../../../core/contracts/vision.contracts.js";
export declare class BroccoliVisionSubstrate {
    private readonly sessions;
    private readonly mediaBlobStore;
    private readonly maxInspectionsPerSession;
    constructor(maxInspectionsPerSession?: number);
    getOrCreateSession(sessionId: string): VisionSessionState;
    recordInspection(sessionId: string, result: VisualInspectionResult): void;
    recordGeneration(sessionId: string, result: ImageGenerationResult): void;
    storeMediaBlob(data: Uint8Array): string;
    getMediaBlob(hash: string): Uint8Array | undefined;
    listInspections(sessionId: string): readonly VisualInspectionResult[];
    listGenerations(sessionId: string): readonly ImageGenerationResult[];
    captureSnapshot(): VisionWorkspaceSnapshot;
    restoreSnapshot(snapshot: VisionWorkspaceSnapshot): void;
    clear(): void;
}
