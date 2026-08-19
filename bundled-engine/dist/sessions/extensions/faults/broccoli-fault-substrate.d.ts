import type { FaultCategory, IBroccoliFaultSubstrate, ProviderHealthRecord } from "../../../core/contracts/fault.contracts.js";
/**
 * In-Memory Broccolidb Fault Substrate.
 *
 * Tracks provider error frequencies, consecutive failures, and cooldown states
 * in zero-GC memory structures.
 */
export declare class BroccoliFaultSubstrate implements IBroccoliFaultSubstrate {
    private readonly healthMap;
    private totalFaultsCount;
    recordFault(provider: string, category: FaultCategory, cooldownMs?: number): void;
    recordSuccess(provider: string): void;
    getProviderHealth(provider: string): ProviderHealthRecord | undefined;
    listProviderHealth(): readonly ProviderHealthRecord[];
    getTotalFaultCount(): number;
    setTotalFaultCount(count: number): void;
    clear(): void;
}
