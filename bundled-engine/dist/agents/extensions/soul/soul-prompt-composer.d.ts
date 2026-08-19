import type { SoulManifest } from "../../../core/contracts/soul.contracts.js";
/**
 * SoulPromptComposer.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm).
 *
 * Pre-compiles a structured, byte-stable Slot #1 identity segment from the active SoulManifest,
 * maximizing prefix cache hits across long-running turns.
 */
export declare class SoulPromptComposer {
    /**
     * Composes a byte-stable, markdown-formatted identity prompt string from a SoulManifest.
     */
    composeIdentityPrompt(manifest: SoulManifest): string;
}
