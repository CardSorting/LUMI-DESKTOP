/**
 * auxiliary-router-supervisor.ts
 *
 * Master supervisor coordinating dynamic auxiliary sub-task dispatching,
 * dynamic user model resolution, failover chains, and quota governance (Phase 101 / ADR-055).
 *
 * Zero hardcoded model names: completely governed by dynamic user configuration.
 */
import type { AuxiliaryProviderConfig, AuxiliaryRoutingRequest, AuxiliaryRoutingResult, AuxiliaryTaskType } from "../../../core/contracts/auxiliary-router.contracts.js";
import { DeterministicAuxiliaryRouter } from "../../../tooling/extensions/router/deterministic-auxiliary-router.js";
import { BroccoliAuxiliarySubstrate } from "../../../sessions/extensions/router/broccoli-auxiliary-substrate.js";
export declare class AuxiliaryRouterSupervisor {
    private router;
    private substrate;
    constructor(router: DeterministicAuxiliaryRouter, substrate: BroccoliAuxiliarySubstrate);
    /**
     * Sets the active user-chosen main session model and provider.
     */
    setUserSessionModel(provider: string, model: string, supportsVision?: boolean): void;
    /**
     * Dynamically registers or updates a user-configured provider.
     */
    registerUserProvider(config: AuxiliaryProviderConfig): void;
    /**
     * Dynamically removes a registered provider.
     */
    removeUserProvider(provider: string): boolean;
    /**
     * Sets a dynamic per-task override for a specific auxiliary task type.
     */
    setTaskOverride(taskType: AuxiliaryTaskType, config: AuxiliaryProviderConfig): void;
    /**
     * Removes a dynamic task override.
     */
    removeTaskOverride(taskType: AuxiliaryTaskType): void;
    setFreeOnly(enabled: boolean): void;
    isFreeOnly(): boolean;
    /**
     * Dispatches an auxiliary routing request using the dynamically selected candidate chain.
     */
    dispatchAuxiliaryTask(request: AuxiliaryRoutingRequest): Promise<AuxiliaryRoutingResult>;
    /**
     * Retrieves the candidate provider chain for a given task type and constraints.
     */
    getRoutingCandidates(taskType: AuxiliaryTaskType, requiresVision?: boolean, customModelOverride?: string): AuxiliaryProviderConfig[];
    listRegisteredProviders(): readonly AuxiliaryProviderConfig[];
    listTaskOverrides(): Record<string, AuxiliaryProviderConfig>;
}
