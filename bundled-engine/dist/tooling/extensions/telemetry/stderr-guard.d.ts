export interface SuppressionStats {
    totalProcessedLines: number;
    suppressedLines: number;
    passedLines: number;
}
/**
 * Pass 92: Stderr Guard Filter
 * Ingests stderr noise suppression and stream error filtering concepts from `packages/utils/src/stderr-guard.ts`.
 * Suppresses harmless CLI warning noise while maintaining critical error trace transparency.
 */
export declare class StderrGuardFilter {
    private suppressionPatterns;
    private processedCount;
    private suppressedCount;
    constructor();
    isSuppressedLine(line: string): boolean;
    filterNoise(text: string): string;
    getSuppressionStats(): SuppressionStats;
}
