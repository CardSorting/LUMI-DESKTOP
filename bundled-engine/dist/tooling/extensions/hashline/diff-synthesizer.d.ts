/**
 * DiffSynthesizer.
 * Absorbed in Pass 65 (ADR-035 / ADR-012).
 *
 * Renders unified diff chunks for display in audit trails and user interfaces.
 */
export declare class DiffSynthesizer {
    renderUnifiedDiff(filePath: string, originalText: string, updatedText: string): string;
}
