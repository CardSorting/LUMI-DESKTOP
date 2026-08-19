/**
 * deterministic-auxiliary-router.ts
 *
 * Deterministic auxiliary client router with 100% dynamic user model selection,
 * user-configured fallback chains, and credit auto-failover (Phase 101 / ADR-055).
 *
 * All auxiliary models, providers, endpoints, and fallback chains are dynamically
 * chosen and registered by the user or active session. No static fallback models exist.
 */
import type { AuxiliaryProviderConfig, AuxiliaryRoutingRequest, AuxiliaryRoutingResult, AuxiliaryTaskType } from "../../../core/contracts/auxiliary-router.contracts.js";
export interface DynamicRouterOptions {
    readonly initialProviders?: readonly AuxiliaryProviderConfig[];
    readonly freeOnly?: boolean;
    readonly dynamicModelResolver?: (taskType: AuxiliaryTaskType, requiresVision?: boolean) => AuxiliaryProviderConfig | undefined;
}
export declare class DeterministicAuxiliaryRouter {
    private providers;
    private taskOverrides;
    private freeOnly;
    private dynamicModelResolver?;
    constructor(options?: DynamicRouterOptions);
    /**
     * Sets the active user session main provider and model dynamically.
     */
    setUserSessionModel(provider: string, model: string, supportsVision?: boolean): void;
    /**
     * Sets a dynamic custom model resolver function.
     */
    setDynamicModelResolver(resolver: (taskType: AuxiliaryTaskType, requiresVision?: boolean) => AuxiliaryProviderConfig | undefined): void;
    /**
     * Registers a user-specified auxiliary provider with arbitrary model and endpoint.
     */
    registerProvider(config: AuxiliaryProviderConfig): void;
    /**
     * Removes a registered auxiliary provider.
     */
    removeProvider(provider: string): boolean;
    /**
     * Sets a dynamic per-task provider and model override chosen by the user.
     */
    setTaskOverride(taskType: AuxiliaryTaskType, config: AuxiliaryProviderConfig): void;
    /**
     * Removes a task-level override.
     */
    removeTaskOverride(taskType: AuxiliaryTaskType): void;
    setFreeOnly(enabled: boolean): void;
    isFreeOnly(): boolean;
    getProviders(): readonly AuxiliaryProviderConfig[];
    getTaskOverrides(): Record<string, AuxiliaryProviderConfig>;
    /**
     * Dynamically resolves the candidate providers based on user configurations and active task constraints.
     */
    resolveCandidates(taskType: AuxiliaryTaskType, requiresVision?: boolean, customModelOverride?: string): AuxiliaryProviderConfig[];
    /**
     * Executes the routing and failover across the user-selected candidates.
     */
    routeAndExecute(request: AuxiliaryRoutingRequest): Promise<AuxiliaryRoutingResult>;
}
