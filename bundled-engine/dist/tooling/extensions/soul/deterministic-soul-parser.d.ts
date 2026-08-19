import type { SoulManifest } from "../../../core/contracts/soul.contracts.js";
/**
 * DeterministicSoulParser.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm).
 *
 * Implements deterministic parsing, Trojan Unicode sanitization, canonical SHA-256 hashing,
 * and standard serialization for SOUL.md manifests.
 */
export declare class DeterministicSoulParser {
    /**
     * Sanitizes text by stripping invisible zero-width characters, directional isolates,
     * bidirectional overrides, and unicode tag characters.
     */
    sanitizeSourceText(text: string): string;
    /**
     * Computes deterministic SHA-256 checksum over canonical manifest data.
     */
    computeSoulHash(manifest: Omit<SoulManifest, "integrityHash">): string;
    /**
     * Builds the default foundational LUMI Core Soul manifest.
     */
    createDefaultSoulManifest(): SoulManifest;
    /**
     * Parses raw SOUL.md markdown text (with optional YAML frontmatter) into a structured SoulManifest.
     */
    parseSoulMarkdown(sourceText: string, fallbackId?: string): SoulManifest;
    /**
     * Serializes a SoulManifest into standard markdown format with YAML frontmatter.
     */
    serializeSoulMarkdown(manifest: SoulManifest): string;
}
