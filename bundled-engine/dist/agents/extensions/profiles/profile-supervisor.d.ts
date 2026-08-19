/**
 * profile-supervisor.ts
 *
 * High-level coordinator managing multi-profile isolation, hierarchical inheritance,
 * blueprint catalog instantiation, structural diffing, and rich slash command UX (/profile) (Target #76 / ADR-119).
 */
import type { ProfileBlueprint, ProfileCloneOptions, ProfileDescriptor, ProfileDiffResult, ProfileExportBundle, ProfileMutation, ProfileQueryFilter } from "../../../core/contracts/profile.contracts.js";
import { BroccoliProfileSubstrate } from "../../../sessions/extensions/profiles/broccoli-profile-substrate.js";
import { DeterministicProfileEngine } from "./deterministic-profile-engine.js";
export declare class ProfileSupervisor {
    private engine;
    private substrate;
    constructor(engine: DeterministicProfileEngine, substrate: BroccoliProfileSubstrate);
    /**
     * Creates a new isolated profile environment.
     */
    createProfile(id: string, name: string, description: string, options?: Partial<ProfileDescriptor>): {
        success: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    /**
     * Instantiates a new profile from a built-in blueprint.
     */
    instantiateBlueprint(blueprintId: string, customId: string, customName?: string): {
        success: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    /**
     * Lists all available blueprints.
     */
    listBlueprints(): readonly ProfileBlueprint[];
    /**
     * Clones an existing profile into a new profile ID.
     */
    cloneProfile(sourceProfileId: string, targetProfileId: string, options?: ProfileCloneOptions): {
        success: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    /**
     * Switches the active profile for a session (with fuzzy resolution fallback).
     */
    switchProfile(sessionId: string, query: string): {
        success: boolean;
        profile?: ProfileDescriptor;
        isFuzzyMatch?: boolean;
        error?: string;
    };
    /**
     * Retrieves a profile by ID or fuzzy alias.
     */
    getProfile(query: string, resolveInheritance?: boolean): {
        success: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    bindSession(sessionId: string, profileId: string): boolean;
    unbindSession(sessionId: string): boolean;
    exportProfileBundle(profileId: string): {
        success: boolean;
        bundle?: ProfileExportBundle;
        error?: string;
    };
    importProfileBundle(bundle: ProfileExportBundle): {
        success: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    /**
     * Gets effective profile resolving inheritance chain.
     */
    getEffectiveProfile(profileId: string): {
        effective: ProfileDescriptor;
        inheritanceChain: string[];
        error?: string;
    };
    /**
     * Gets the active profile for a session.
     */
    getSessionProfile(sessionId: string): ProfileDescriptor;
    /**
     * Lists all profiles or queries with Natural Query DSL / filters.
     */
    listProfiles(queryOrFilter?: string | ProfileQueryFilter): readonly ProfileDescriptor[];
    /**
     * Performs structural diff comparison between two profiles.
     */
    diffProfiles(profileIdA: string, profileIdB: string): ProfileDiffResult | undefined;
    /**
     * Toggles favorite status for a profile.
     */
    toggleFavorite(profileId: string): boolean;
    /**
     * Restores an archived profile.
     */
    restoreProfile(profileId: string): ProfileDescriptor | undefined;
    /**
     * Updates an existing profile.
     */
    updateProfile(profileId: string, mutation: ProfileMutation): {
        success: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    /**
     * Deletes a profile.
     */
    deleteProfile(profileId: string): {
        success: boolean;
        error?: string;
    };
    /**
     * Exports profile to signed JSON bundle.
     */
    exportProfile(profileId: string): {
        success: boolean;
        bundle?: ProfileExportBundle;
        error?: string;
    };
    /**
     * Imports a verified signed profile bundle.
     */
    importProfile(bundle: ProfileExportBundle): {
        success: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    /**
     * Renders the prefix-cache-stable contextual prompt block for the active session profile.
     */
    renderSessionProfileContext(sessionId: string): string;
    /**
     * Executes interactive /profile slash commands.
     */
    executeSlashCommand(sessionId: string, commandLine: string): {
        success: boolean;
        output: string;
    };
    auditHealth(): import("../../../core/contracts/profile.contracts.js").ProfileHealthAuditReport;
    getMetrics(): import("../../../core/contracts/profile.contracts.js").ProfileMetricsReport;
    getGroupedProfiles(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/profile.contracts.js").ProfileGroupedLane[];
    queryDsl(query: any): readonly ProfileDescriptor[];
    bulkPurge(profileIds: readonly string[]): import("../../../core/contracts/profile.contracts.js").ProfileBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliProfileSubstrate;
    getEngine(): DeterministicProfileEngine;
}
