/**
 * wake-word.contracts.ts
 *
 * Core contracts, data types, and invariants for
 * Streaming Acoustic Wake-Word Detection, Ring-Buffer Audio Engine & Hands-Free Trigger
 * (Phase 121 / ADR-097 / Target #54).
 */
export const DEFAULT_WAKE_WORD_CONFIG = {
    enabled: true,
    provider: "openwakeword",
    phrase: "hey lumi",
    sensitivity: 0.6,
    confirmationFrames: 3,
    cooldownSeconds: 2.0,
};
