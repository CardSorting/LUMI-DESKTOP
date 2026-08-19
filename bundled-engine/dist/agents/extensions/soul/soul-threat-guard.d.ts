import type { SoulManifest, SoulMutationIntent } from "../../../core/contracts/soul.contracts.js";
export interface ThreatScanResult {
    readonly isSafe: boolean;
    readonly blockedReason?: string;
    readonly threatsDetected: readonly string[];
    readonly category: "clean" | "trojan_unicode" | "roleplay_hijack" | "axiom_tamper" | "c2_command";
}
/**
 * SoulThreatGuard.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm).
 *
 * Implements an axiomatic firewall against prompt injection, role-play hijacking,
 * Trojan Unicode attacks, and illegal axiom modifications.
 */
export declare class SoulThreatGuard {
    private readonly forbiddenPatterns;
    /**
     * Scans a text string (prompt or soul body) for threats.
     */
    scanContent(text: string): ThreatScanResult;
    /**
     * Validates a proposed SoulMutationIntent against the active SoulManifest and axiomatic invariants.
     */
    validateMutation(activeManifest: SoulManifest, intent: SoulMutationIntent): ThreatScanResult;
}
