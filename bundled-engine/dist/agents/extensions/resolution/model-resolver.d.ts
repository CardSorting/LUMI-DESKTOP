export interface ModelResolutionMetrics {
    totalTurns: number;
    totalTokensEstimated: number;
    fallbackTriggeredCount: number;
}
export declare class ModelResolver {
    private readonly primaryModel;
    private readonly fallbackModels;
    private currentActiveModel;
    private fallbackCount;
    private totalTurnsExecuted;
    private estimatedTokensConsumed;
    constructor(primaryModel?: string, fallbackModels?: readonly string[]);
    getActiveModel(): string;
    setActiveModel(modelName: string): void;
    recordTurnExecution(promptLength: number, responseLength: number): void;
    triggerFallback(reason?: string): string;
    resetToPrimary(): void;
    getMetrics(): ModelResolutionMetrics;
}
