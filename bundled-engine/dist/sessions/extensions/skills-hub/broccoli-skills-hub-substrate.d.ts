/**
 * broccoli-skills-hub-substrate.ts
 *
 * In-memory Broccolidb repository for installed skill packages, remote manifests,
 * quarantine isolation vaults, and audit logs (Phase 89 / ADR-041).
 */
import type { SkillInstallationResult, SkillPackage, SkillRegistryManifest, SkillsHubWorkspaceSnapshot } from "../../../core/contracts/skills-hub.contracts.js";
export declare class BroccoliSkillsHubSubstrate {
    private installed;
    private quarantined;
    private manifests;
    private history;
    constructor();
    recordInstallation(result: SkillInstallationResult, pkg?: SkillPackage): void;
    storeManifest(manifest: SkillRegistryManifest): void;
    listInstalled(): readonly SkillPackage[];
    listQuarantined(): readonly SkillPackage[];
    listHistory(limit?: number): readonly SkillInstallationResult[];
    exportSnapshot(): SkillsHubWorkspaceSnapshot;
    importSnapshot(snapshot: SkillsHubWorkspaceSnapshot): void;
    clear(): void;
}
