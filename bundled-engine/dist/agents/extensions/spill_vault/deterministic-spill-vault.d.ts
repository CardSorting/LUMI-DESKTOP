/**
 * deterministic-spill-vault.ts
 *
 * Symlink-safe exclusive file vault, context-overflow tool result persistence,
 * and multi-tier turn budget governor (Phase 117 / ADR-093 / Target #50).
 */
import { type PersistedResultDescriptor, type TurnBudgetConfig, type TurnBudgetEnforcementResult } from "../../../core/contracts/spill-vault.contracts.js";
export declare class DeterministicSpillVault {
    /**
     * Symlink-safe directory creation enforcing 0o700 permissions.
     */
    ensureSpillDirectory(dirPath: string, privateMode?: boolean): string;
    /**
     * Symlink-safe exclusive file write using O_CREAT | O_EXCL and 0o600 permissions.
     */
    writeSpillFile(dirPath: string, filename: string, content: string, privateMode?: boolean): string;
    /**
     * Generate structured head/tail preview for oversized content.
     */
    generatePreview(content: string, headChars?: number, tailChars?: number): {
        preview: string;
        isTruncated: boolean;
    };
    /**
     * Persist a tool result if its size exceeds maxResultChars.
     */
    maybePersistResult(toolUseId: string, toolName: string, content: string, sessionId: string, spillDir: string, config?: Partial<TurnBudgetConfig>): {
        inContextText: string;
        persisted?: PersistedResultDescriptor;
    };
    /**
     * Enforce aggregate per-turn character budget across multiple tool results.
     */
    enforceTurnBudget(results: readonly {
        id: string;
        toolName: string;
        text: string;
    }[], sessionId: string, spillDir: string, config?: Partial<TurnBudgetConfig>): {
        updatedResults: {
            id: string;
            toolName: string;
            text: string;
        }[];
        outcome: TurnBudgetEnforcementResult;
    };
    /**
     * Spill oversized hook-injected context to disk.
     */
    spillHookContext(contextText: string, sessionId: string, spillDir: string, config?: Partial<TurnBudgetConfig>): {
        inPromptContext: string;
        isSpilled: boolean;
        filePath?: string;
    };
    /**
     * Read raw content from a persisted spill file.
     */
    readPersistedFile(filePath: string): string;
    private generateSafeFilename;
}
