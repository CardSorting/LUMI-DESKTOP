/**
 * Pass 92: Stderr Guard Filter
 * Ingests stderr noise suppression and stream error filtering concepts from `packages/utils/src/stderr-guard.ts`.
 * Suppresses harmless CLI warning noise while maintaining critical error trace transparency.
 */
export class StderrGuardFilter {
    suppressionPatterns;
    processedCount;
    suppressedCount;
    constructor() {
        this.processedCount = 0;
        this.suppressedCount = 0;
        this.suppressionPatterns = [
            /ExperimentalWarning/i,
            /DeprecationWarning/i,
            /Debugger attached/i,
            /punycode/i,
        ];
    }
    isSuppressedLine(line) {
        return this.suppressionPatterns.some((pattern) => pattern.test(line));
    }
    filterNoise(text) {
        const lines = text.split("\n");
        const cleanLines = [];
        for (const line of lines) {
            this.processedCount++;
            if (this.isSuppressedLine(line)) {
                this.suppressedCount++;
            }
            else {
                cleanLines.push(line);
            }
        }
        return cleanLines.join("\n");
    }
    getSuppressionStats() {
        return {
            totalProcessedLines: this.processedCount,
            suppressedLines: this.suppressedCount,
            passedLines: this.processedCount - this.suppressedCount,
        };
    }
}
