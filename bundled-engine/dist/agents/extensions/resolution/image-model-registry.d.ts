export interface ImageModelSpecs {
    modelName: string;
    provider: "openai" | "google" | "recraft" | "custom";
    supportedAspectRatios: string[];
    maxOutputResolution: string;
}
/**
 * ImageModelRegistry.
 * Absorbed from packages/ai/src/image-models.ts (Pass 26 / ADR-012).
 *
 * Maintains specifications and capabilities for AI image generation models.
 */
export declare class ImageModelRegistry {
    private readonly imageModels;
    constructor();
    private registerDefaults;
    registerModel(specs: ImageModelSpecs): void;
    getModelInfo(modelName: string): ImageModelSpecs | undefined;
}
