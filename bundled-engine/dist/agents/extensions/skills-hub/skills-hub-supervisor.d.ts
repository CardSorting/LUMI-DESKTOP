/**
 * skills-hub-supervisor.ts
 *
 * Master Skills Hub Supervisor coordinating remote package discovery, cryptographic
 * integrity validation, and in-memory registry synchronization (Phase 89 / ADR-041).
 */
import type { SkillInstallationResult, SkillPackage, SkillRegistryManifest, SkillsHubWorkspaceSnapshot } from "../../../core/contracts/skills-hub.contracts.js";
import { DeterministicSkillsHub } from "../../../tooling/extensions/skills-hub/deterministic-skills-hub.js";
import { BroccoliSkillsHubSubstrate } from "../../../sessions/extensions/skills-hub/broccoli-skills-hub-substrate.js";
export declare class SkillsHubSupervisor {
    private hub;
    private substrate;
    constructor(hub: DeterministicSkillsHub, substrate: BroccoliSkillsHubSubstrate);
    /**
     * Searches skill packages across active registries.
     */
    search(query: string, tag?: string): readonly SkillPackage[];
    /**
     * Installs a skill package with SHA-256 integrity and quarantine triage.
     */
    install(packageId: string): SkillInstallationResult;
    /**
     * Adds a remote registry manifest.
     */
    registerManifest(manifest: SkillRegistryManifest): void;
    /**
     * Returns current installed skill packages.
     */
    listInstalled(): readonly SkillPackage[];
    /**
     * Returns quarantined skill packages.
     */
    listQuarantined(): readonly SkillPackage[];
    /**
     * Returns workspace stats.
     */
    getStats(): SkillsHubWorkspaceSnapshot;
    /**
     * Returns historical installation logs.
     */
    listHistory(limit?: number): readonly SkillInstallationResult[];
}
