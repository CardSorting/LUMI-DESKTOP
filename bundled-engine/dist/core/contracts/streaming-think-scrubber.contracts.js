/**
 * streaming-think-scrubber.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Streaming Reasoning Tag Scrubber,
 * Boundary Gated Holdback Buffer & Live Delta Filter Subsystem (Phase 137 / ADR-113 / Target #77).
 */
export const DEFAULT_REASONING_TAG_NAMES = [
    "think",
    "thinking",
    "reasoning",
    "thought",
    "REASONING_SCRATCHPAD",
];
export const DEFAULT_STREAMING_THINK_SCRUBBER_CONFIG = {
    enabled: true,
    tagNames: DEFAULT_REASONING_TAG_NAMES,
    preserveProseMentions: true,
    discardUnterminatedOnFlush: true,
};
