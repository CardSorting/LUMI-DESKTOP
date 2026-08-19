/**
 * deterministic-subdir-hint-engine.ts
 *
 * Ultra-High-Performance Pure TypeScript Path Extractor, Ancestor Traverser,
 * Workspace Confinement, SHA-256 Digest Calculator & Hint Formatter
 * (Phase 129 / ADR-105 / Target #62).
 */
import type { DiscoveredSubdirHint, SubdirectoryHintsConfig } from "../../../core/contracts/subdirectory-hints.contracts.js";
export declare class DeterministicSubdirHintEngine {
    private excludedSetsCache;
    private getExcludedSet;
    /**
     * Calculates SHA-256 hex digest of string content.
     */
    computeDigest(content: string): string;
    /**
     * Checks if candidate directory path is within the workspace workingDir.
     */
    isWithinWorkspace(dirPath: string, workingDir: string): boolean;
    /**
     * Checks if directory name is in excluded list (e.g. node_modules, .git, vendor).
     */
    isExcludedDirectory(dirPath: string, workingDir: string, excludedSet: Set<string> | readonly string[]): boolean;
    /**
     * Extracts path candidate directories from tool arguments.
     */
    extractCandidateDirectories(toolName: string, args: Record<string, unknown>, config: SubdirectoryHintsConfig): string[];
    /**
     * Walks up ancestors from a resolved directory up to maxAncestorWalk levels.
     */
    addPathCandidates(rawPath: string, workingDir: string, config: SubdirectoryHintsConfig, candidates: string[] | Set<string>, excludedSet?: Set<string>): void;
    /**
     * Extracts path-like tokens from shell commands.
     */
    extractPathsFromCommand(cmd: string, workingDir: string, config: SubdirectoryHintsConfig, candidates: string[] | Set<string>, excludedSet?: Set<string>): void;
    /**
     * Formats discovered hints into markdown attachments for tool return messages.
     */
    formatHintAttachment(hints: readonly DiscoveredSubdirHint[]): string;
    formatDiscoveredHint(hint: DiscoveredSubdirHint): string;
    formatDiscoveryResult(result: {
        hintsFound: readonly DiscoveredSubdirHint[];
        durationMs: number;
    }): string;
}
