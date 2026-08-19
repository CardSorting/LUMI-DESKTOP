export class ModelResolver {
    primaryModel;
    fallbackModels;
    currentActiveModel;
    fallbackCount = 0;
    totalTurnsExecuted = 0;
    estimatedTokensConsumed = 0;
    constructor(primaryModel = "gpt-5.6-terra", fallbackModels = ["gpt-5.6-luna", "gpt-5.6-sol", "gpt-5.6-codex"]) {
        this.primaryModel = primaryModel;
        this.fallbackModels = fallbackModels;
        this.currentActiveModel = primaryModel;
    }
    getActiveModel() {
        return this.currentActiveModel;
    }
    setActiveModel(modelName) {
        this.currentActiveModel = modelName;
    }
    recordTurnExecution(promptLength, responseLength) {
        this.totalTurnsExecuted += 1;
        this.estimatedTokensConsumed += Math.ceil((promptLength + responseLength) / 4);
    }
    triggerFallback(reason) {
        this.fallbackCount += 1;
        const nextIndex = (this.fallbackCount - 1) % this.fallbackModels.length;
        this.currentActiveModel = this.fallbackModels[nextIndex];
        if (reason) {
            console.warn(`[ModelResolver] Fallback triggered to '${this.currentActiveModel}': ${reason}`);
        }
        return this.currentActiveModel;
    }
    resetToPrimary() {
        this.currentActiveModel = this.primaryModel;
    }
    getMetrics() {
        return {
            totalTurns: this.totalTurnsExecuted,
            totalTokensEstimated: this.estimatedTokensConsumed,
            fallbackTriggeredCount: this.fallbackCount,
        };
    }
}
