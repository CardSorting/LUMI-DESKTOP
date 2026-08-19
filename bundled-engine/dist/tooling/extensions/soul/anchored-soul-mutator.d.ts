import type { SoulManifest, SoulMutationIntent, SoulMutationResult } from "../../../core/contracts/soul.contracts.js";
import { DeterministicSoulParser } from "./deterministic-soul-parser.js";
import { AnchoredHands } from "../hashline/hands.js";
/**
 * AnchoredSoulMutator.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm).
 *
 * Enforces line-anchored non-destructive mutations, read-before-write provenance,
 * trait weight bounds, and immutable axiom protections on SOUL.md manifests.
 */
export declare class AnchoredSoulMutator {
    private readonly parser;
    private readonly hands;
    private readonly forensicReadRegistry;
    constructor(parser?: DeterministicSoulParser, hands?: AnchoredHands);
    /**
     * Registers a forensic read to satisfy the read-before-write provenance rule.
     */
    recordForensicRead(soulId: string, currentHash: string): void;
    /**
     * Applies a mutation intent against an active SoulManifest with strict invariant validation.
     */
    applyMutation(currentManifest: SoulManifest, intent: SoulMutationIntent, currentTick?: number): SoulMutationResult;
}
