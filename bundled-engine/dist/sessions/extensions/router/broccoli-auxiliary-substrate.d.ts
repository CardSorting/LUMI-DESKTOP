/**
 * broccoli-auxiliary-substrate.ts
 *
 * In-memory Broccolidb repository for dynamic auxiliary provider configs,
 * task overrides, and fallback routing tables (Phase 101 / ADR-055).
 */
import type { AuxiliaryProviderConfig, AuxiliaryWorkspaceSnapshot } from "../../../core/contracts/auxiliary-router.contracts.js";
export declare class BroccoliAuxiliarySubstrate {
    private providers;
    private taskOverrides;
    private freeOnly;
    constructor();
    addProvider(config: AuxiliaryProviderConfig): void;
    removeProvider(provider: string): boolean;
    getProvider(provider: string): AuxiliaryProviderConfig | undefined;
    getAllProviders(): readonly AuxiliaryProviderConfig[];
    setOverride(taskType: string, config: AuxiliaryProviderConfig): void;
    removeOverride(taskType: string): void;
    getOverride(taskType: string): AuxiliaryProviderConfig | undefined;
    getAllOverrides(): Record<string, AuxiliaryProviderConfig>;
    setFreeOnly(enabled: boolean): void;
    getFreeOnly(): boolean;
    exportSnapshot(): AuxiliaryWorkspaceSnapshot;
    importSnapshot(snapshot: AuxiliaryWorkspaceSnapshot): void;
    clear(): void;
}
