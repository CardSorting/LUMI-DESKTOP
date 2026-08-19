/**
 * thread-context.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Async Context Propagation,
 * Security Callback Inheritance & Fail-Closed Approval Lifecycle Subsystem
 * (Phase 133 / ADR-109 / Target #66).
 */
export const DEFAULT_CONTEXT_PROPAGATION_CONFIG = {
    failClosedOnMissingApproval: true,
    allowNonInteractiveAutoApprove: false,
    auditLogDispatches: true,
    maxActiveContexts: 100,
};
