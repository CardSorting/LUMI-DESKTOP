/**
 * turn-retry.contracts.ts
 *
 * Core data contracts, interfaces, and invariants for Turn Retry State Machine,
 * One-Shot Recovery Guards & Adaptive Payload Restart Subsystem
 * (Phase 131 / ADR-107 / Target #64).
 */
export const DEFAULT_TURN_RETRY_GUARDS = {
    codexAuthRetryAttempted: false,
    anthropicAuthRetryAttempted: false,
    nousAuthRetryAttempted: false,
    nousPaidEntitlementRefreshAttempted: false,
    copilotAuthRetryAttempted: false,
    copilotStaleCredRetryAttempted: false,
    vertexAuthRetryAttempted: false,
    thinkingSigRetryAttempted: false,
    invalidEncryptedContentRetryAttempted: false,
    nativeCompactionRejectRetryAttempted: false,
    imageShrinkRetryAttempted: false,
    multimodalToolContentRetryAttempted: false,
    oauth1mBetaRetryAttempted: false,
    llamaCppGrammarRetryAttempted: false,
    primaryRecoveryAttempted: false,
    hasRetried429: false,
    authFailoverAttempted: false,
};
export const DEFAULT_TURN_RESTART_SIGNALS = {
    restartWithCompressedMessages: false,
    restartWithLengthContinuation: false,
    restartWithRebuiltMessages: false,
    restartWithRedirectedMessages: false,
};
export const DEFAULT_TURN_RETRY_CONFIG = {
    maxRetriesPerTurn: 5,
    maxCompressionAttempts: 3,
    allowedRecoveryBranches: Object.keys(DEFAULT_TURN_RETRY_GUARDS),
};
