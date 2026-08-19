/**
 * In-Memory Broccolidb Substrate for Native Nous Portal Provider State & Account Ledgers
 * Reference: hermes-agent-main/agent/portal_tags.py, hermes_cli/nous_account.py
 * Subsystem: Target #73 / ADR-116
 */
import type { NousPortalAccountInfo, NousPortalDeviceCodeSession, NousPortalModelSpec, NousPortalStateSnapshot } from "../../../core/contracts/nous-portal.contracts.js";
export declare class BroccoliNousPortalSubstrate {
    private accountInfo;
    private activeDeviceSession;
    private readonly cachedModels;
    private totalInvocations;
    private totalTokensConsumed;
    private totalEstimatedSpendUsd;
    private lastFetchedAtMs;
    private lastUpdatedMs;
    constructor();
    private registerDefaultModels;
    setAccountInfo(account: NousPortalAccountInfo | null): void;
    getAccountInfo(): NousPortalAccountInfo;
    setDeviceSession(session: NousPortalDeviceCodeSession | null): void;
    getDeviceSession(): NousPortalDeviceCodeSession | null;
    getModels(): NousPortalModelSpec[];
    getModel(id: string): NousPortalModelSpec | undefined;
    setModels(models: NousPortalModelSpec[]): void;
    isModelsCacheFresh(ttlMs?: number): boolean;
    upsertModel(spec: NousPortalModelSpec): void;
    recordInvocation(tokensConsumed: number, estimatedCostUsd: number): void;
    getMetrics(): {
        totalInvocations: number;
        totalTokensConsumed: number;
        totalEstimatedSpendUsd: number;
        lastFetchedAtMs: number;
        lastUpdatedMs: number;
    };
    createStateSnapshot(): NousPortalStateSnapshot;
    restoreStateSnapshot(snapshot: NousPortalStateSnapshot): void;
    clear(): void;
}
