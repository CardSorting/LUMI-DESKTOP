/**
 * multimodal-vision-supervisor.ts
 *
 * Master Multimodal Vision Supervisor.
 * Coordinates visual image inspection, semantic perception heuristics,
 * synthetic asset generation, and format normalization.
 */
import type { ImageGenerationRequest, ImageGenerationResult, VisionSessionState, VisualInspectionResult } from "../../../core/contracts/vision.contracts.js";
import { DeterministicImageCodec } from "../../../tooling/extensions/vision/deterministic-image-codec.js";
import { BroccoliVisionSubstrate } from "../../../sessions/extensions/vision/broccoli-vision-substrate.js";
export declare class MultimodalVisionSupervisor {
    private readonly codec;
    private readonly substrate;
    constructor(codec?: DeterministicImageCodec, substrate?: BroccoliVisionSubstrate);
    getCodec(): DeterministicImageCodec;
    getSubstrate(): BroccoliVisionSubstrate;
    /**
     * Inspects an image file from disk or in-memory byte buffer.
     */
    inspectImage(imageSource: string | Uint8Array, cwd?: string, sessionId?: string): Promise<VisualInspectionResult>;
    /**
     * Generates a deterministic image asset conforming to prompt and aspect ratio specifications.
     */
    generateImage(request: ImageGenerationRequest, sessionId?: string): Promise<ImageGenerationResult>;
    /**
     * Performs semantic visual captioning and structural perception.
     */
    describeImage(imageSource: string | Uint8Array, userPrompt?: string, cwd?: string, sessionId?: string): Promise<string>;
    /**
     * Queries vision session history.
     */
    getSessionStatus(sessionId: string): VisionSessionState;
}
