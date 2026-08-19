/**
 * deterministic-thread-context-engine.ts
 *
 * Pure TypeScript AsyncLocalStorage Context Holder, Security Callback Propagator
 * & Fail-Closed Approval Gate Engine (Phase 133 / ADR-109 / Target #66).
 */
import { AsyncLocalStorage } from "node:async_hooks";
export class DeterministicThreadContextEngine {
    asyncLocalStorage = new AsyncLocalStorage();
    /**
     * Returns the currently active context store, if one is running in the current async execution stack.
     */
    getActiveContextStore() {
        return this.asyncLocalStorage.getStore();
    }
    /**
     * Executes a synchronous or asynchronous function within a bound execution context.
     */
    runWithStore(store, fn) {
        return this.asyncLocalStorage.run(store, fn);
    }
    /**
     * Evaluates if a dangerous command should be approved or blocked under fail-closed security rules.
     */
    async evaluateApproval(command, reason, config) {
        const currentStore = this.getActiveContextStore();
        // 1. Missing context or missing approval callback in interactive mode -> Fail Closed
        if (!currentStore || !currentStore.approvalCallback) {
            if (config.failClosedOnMissingApproval) {
                return {
                    approved: false,
                    failClosed: true,
                    rationale: "Fail-closed: No security approval callback registered in active async context.",
                };
            }
            if (config.allowNonInteractiveAutoApprove && (!currentStore || !currentStore.descriptor.isInteractive)) {
                return {
                    approved: true,
                    failClosed: false,
                    rationale: "Auto-approved: Non-interactive mode permitted by configuration.",
                };
            }
            return {
                approved: false,
                failClosed: true,
                rationale: "Denied: Missing approval callback.",
            };
        }
        // 2. Invoke parent approval callback with try-catch fail-closed protection
        try {
            const userApproved = await currentStore.approvalCallback(command, reason);
            return {
                approved: userApproved,
                failClosed: false,
                rationale: userApproved ? "User explicitly approved execution." : "User denied execution.",
            };
        }
        catch (err) {
            return {
                approved: false,
                failClosed: true,
                rationale: `Fail-closed: Approval callback threw an error: ${String(err)}`,
            };
        }
    }
    /**
     * Resolves sudo password from the active context's callback.
     */
    async evaluateSudo() {
        const currentStore = this.getActiveContextStore();
        if (!currentStore || !currentStore.sudoPasswordCallback) {
            return undefined;
        }
        try {
            return await currentStore.sudoPasswordCallback();
        }
        catch {
            return undefined;
        }
    }
    /**
     * Creates a callable wrapper that propagates the active thread context across async worker dispatches.
     */
    propagateContext(target) {
        const parentStore = this.getActiveContextStore();
        if (!parentStore) {
            return async (...args) => await target(...args);
        }
        return async (...args) => {
            return this.asyncLocalStorage.run(parentStore, async () => {
                return await target(...args);
            });
        };
    }
    /**
     * Spawns a child context descriptor inheriting parent platform and security metadata.
     */
    createChildDescriptor(parent, childId, metadataOverrides = {}) {
        return {
            contextId: childId,
            parentSessionId: parent.contextId,
            platform: parent.platform,
            hasApprovalCallback: parent.hasApprovalCallback,
            hasSudoCallback: parent.hasSudoCallback,
            isInteractive: parent.isInteractive,
            createdAt: Date.now(),
            metadata: { ...parent.metadata, ...metadataOverrides },
        };
    }
    /**
     * Formats a summary string of context descriptor state.
     */
    formatContextSummary(desc) {
        const security = desc.hasApprovalCallback ? "Approval: Yes" : "Approval: None";
        const sudo = desc.hasSudoCallback ? "Sudo: Yes" : "Sudo: None";
        const mode = desc.isInteractive ? "Interactive" : "Autonomous";
        return `[${desc.contextId}] Platform: ${desc.platform} | Mode: ${mode} | ${security} | ${sudo}`;
    }
}
