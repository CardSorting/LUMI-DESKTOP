/**
 * auxiliary-router-supervisor.ts
 *
 * Master supervisor coordinating dynamic auxiliary sub-task dispatching,
 * dynamic user model resolution, failover chains, and quota governance (Phase 101 / ADR-055).
 *
 * Zero hardcoded model names: completely governed by dynamic user configuration.
 */
import { DeterministicAuxiliaryRouter } from "../../../tooling/extensions/router/deterministic-auxiliary-router.js";
import { BroccoliAuxiliarySubstrate } from "../../../sessions/extensions/router/broccoli-auxiliary-substrate.js";
export class AuxiliaryRouterSupervisor {
    router;
    substrate;
    constructor(router, substrate) {
        this.router = router;
        this.substrate = substrate;
    }
    /**
     * Sets the active user-chosen main session model and provider.
     */
    setUserSessionModel(provider, model, supportsVision = true) {
        this.router.setUserSessionModel(provider, model, supportsVision);
        this.substrate.addProvider({
            provider,
            model,
            priority: 0,
            supportsVision,
        });
    }
    /**
     * Dynamically registers or updates a user-configured provider.
     */
    registerUserProvider(config) {
        this.router.registerProvider(config);
        this.substrate.addProvider(config);
    }
    /**
     * Dynamically removes a registered provider.
     */
    removeUserProvider(provider) {
        this.router.removeProvider(provider);
        return this.substrate.removeProvider(provider);
    }
    /**
     * Sets a dynamic per-task override for a specific auxiliary task type.
     */
    setTaskOverride(taskType, config) {
        this.router.setTaskOverride(taskType, config);
        this.substrate.setOverride(taskType, config);
    }
    /**
     * Removes a dynamic task override.
     */
    removeTaskOverride(taskType) {
        this.router.removeTaskOverride(taskType);
        this.substrate.removeOverride(taskType);
    }
    setFreeOnly(enabled) {
        this.router.setFreeOnly(enabled);
        this.substrate.setFreeOnly(enabled);
    }
    isFreeOnly() {
        return this.router.isFreeOnly();
    }
    /**
     * Dispatches an auxiliary routing request using the dynamically selected candidate chain.
     */
    async dispatchAuxiliaryTask(request) {
        return this.router.routeAndExecute(request);
    }
    /**
     * Retrieves the candidate provider chain for a given task type and constraints.
     */
    getRoutingCandidates(taskType, requiresVision = false, customModelOverride) {
        return this.router.resolveCandidates(taskType, requiresVision, customModelOverride);
    }
    listRegisteredProviders() {
        return this.router.getProviders();
    }
    listTaskOverrides() {
        return this.router.getTaskOverrides();
    }
}
