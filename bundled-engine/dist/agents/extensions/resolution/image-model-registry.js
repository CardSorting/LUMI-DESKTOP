/**
 * ImageModelRegistry.
 * Absorbed from packages/ai/src/image-models.ts (Pass 26 / ADR-012).
 *
 * Maintains specifications and capabilities for AI image generation models.
 */
export class ImageModelRegistry {
    imageModels = new Map();
    constructor() {
        this.registerDefaults();
    }
    registerDefaults() {
        this.registerModel({
            modelName: "dall-e-3",
            provider: "openai",
            supportedAspectRatios: ["1:1", "16:9", "9:16"],
            maxOutputResolution: "1024x1024",
        });
        this.registerModel({
            modelName: "imagen-3",
            provider: "google",
            supportedAspectRatios: ["1:1", "16:9", "4:3"],
            maxOutputResolution: "2048x2048",
        });
    }
    registerModel(specs) {
        this.imageModels.set(specs.modelName, specs);
    }
    getModelInfo(modelName) {
        return this.imageModels.get(modelName);
    }
}
