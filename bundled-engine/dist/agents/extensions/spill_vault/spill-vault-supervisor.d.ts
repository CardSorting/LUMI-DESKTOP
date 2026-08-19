/**
 * spill-vault-supervisor.ts
 *
 * Master supervisor coordinating symlink-safe tool result spilling,
 * multi-tier turn budget enforcement, and session-isolated persistence tracking
 * (Phase 117 / ADR-093 / Target #50).
 */
import type { BroccoliSpillVaultSubstrate } from "../../../sessions/extensions/spill_vault/broccoli-spill-vault-substrate.js";
import type { DeterministicSpillVault } from "./deterministic-spill-vault.js";
import type { PersistedResultDescriptor, SpillVaultMetrics, TurnBudgetConfig, TurnBudgetEnforcementResult } from "../../../core/contracts/spill-vault.contracts.js";
export declare class SpillVaultSupervisor {
    private readonly substrate;
    private readonly vault;
    private readonly defaultSpillDir;
    private config;
    constructor(substrate: BroccoliSpillVaultSubstrate, vault: DeterministicSpillVault, spillDir?: string, config?: Partial<TurnBudgetConfig>);
    /**
     * Persist a tool result if oversized and record in substrate.
     */
    persistResult(toolUseId: string, toolName: string, content: string, sessionId?: string): {
        inContextText: string;
        persisted?: PersistedResultDescriptor;
    };
    /**
     * Enforce aggregate character budget across multiple tool results.
     */
    enforceTurnBudget(results: readonly {
        id: string;
        toolName: string;
        text: string;
    }[], sessionId?: string): {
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
    spillHook(contextText: string, sessionId?: string): {
        inPromptContext: string;
        isSpilled: boolean;
        filePath?: string;
    };
    /**
     * Read raw content from persisted result or file path.
     */
    readPersistedContent(resultIdOrPath: string): string;
    listSessionResults(sessionId: string): readonly PersistedResultDescriptor[];
    listAllResults(): readonly PersistedResultDescriptor[];
    getMetrics(): SpillVaultMetrics;
    setConfig(config: Partial<TurnBudgetConfig>): void;
    clear(): void;
}
