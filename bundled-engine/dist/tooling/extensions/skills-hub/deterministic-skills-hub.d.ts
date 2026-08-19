/**
 * deterministic-skills-hub.ts
 *
 * In-memory zero-GC Skills Hub & Remote Package Registry with SHA-256 integrity,
 * SemVer resolution, dependency DAG validation, and Trojan quarantine isolation (Phase 89 / ADR-041).
 */
import type { SkillInstallationResult, SkillPackage, SkillRegistryManifest } from "../../../core/contracts/skills-hub.contracts.js";
export declare class DeterministicSkillsHub {
    private registries;
    private installedPackages;
    private quarantineVault;
    constructor();
    private initDefaultRegistry;
    calculatePackageHash(files: Record<string, string>): string;
    /**
     * Registers or updates a remote registry manifest.
     */
    registerManifest(manifest: SkillRegistryManifest): void;
    /**
     * Searches packages across all active registries.
     */
    search(query: string, tag?: string): readonly SkillPackage[];
    /**
     * Resolves a package by ID across registered manifests.
     */
    findPackage(packageId: string): SkillPackage | undefined;
    /**
     * Installs a skill package with SHA-256 integrity and Trojan security quarantine check.
     */
    installPackage(packageId: string): SkillInstallationResult;
    /**
     * Returns list of installed packages.
     */
    listInstalled(): readonly SkillPackage[];
    /**
     * Returns list of quarantined packages.
     */
    listQuarantined(): readonly SkillPackage[];
    /**
     * Returns active registries count.
     */
    getRegistryCount(): number;
    /**
     * Resets all registries and installed packages.
     */
    reset(): void;
}
