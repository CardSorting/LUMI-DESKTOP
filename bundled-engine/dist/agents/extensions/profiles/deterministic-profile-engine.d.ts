/**
 * deterministic-profile-engine.ts
 *
 * Deterministic engine for profile validation, inheritance resolution, blueprint catalog,
 * structural diffing, Natural Query DSL parsing, and cryptographic bundle export/import (Target #76 / ADR-119).
 */
import type { ProfileBlueprint, ProfileCloneOptions, ProfileDescriptor, ProfileDiffResult, ProfileExportBundle, ProfileQueryFilter } from "../../../core/contracts/profile.contracts.js";
import type { BroccoliProfileSubstrate } from "../../../sessions/extensions/profiles/broccoli-profile-substrate.js";
export declare class DeterministicProfileEngine {
    private readonly blueprints;
    constructor();
    private initBlueprints;
    /**
     * Retrieves all available built-in blueprints.
     */
    listBlueprints(): readonly ProfileBlueprint[];
    /**
     * Retrieves a specific blueprint by ID.
     */
    getBlueprint(id: string): ProfileBlueprint | undefined;
    /**
     * Instantiates a new profile descriptor from a blueprint.
     */
    instantiateBlueprint(blueprintId: string, customId: string, customName?: string): ProfileDescriptor | undefined;
    /**
     * Validates a profile ID against strict slug constraints.
     */
    validateProfileId(id: string): {
        valid: boolean;
        error?: string;
    };
    /**
     * Resolves effective profile attributes through hierarchical inheritance with cycle detection.
     */
    resolveInheritedProfile(profile: ProfileDescriptor, substrate: BroccoliProfileSubstrate): {
        resolved: ProfileDescriptor;
        inheritanceChain: string[];
        error?: string;
    };
    /**
     * Generates a structural diff comparison between two profiles.
     */
    diffProfiles(profileA: ProfileDescriptor, profileB: ProfileDescriptor): ProfileDiffResult;
    /**
     * Parses Natural Query DSL expressions like 'is:favorite tag:coding model:gpt* sort:recent'
     */
    parseQueryDSL(query: string): ProfileQueryFilter;
    /**
     * Clones a profile descriptor according to the specified clone kind.
     */
    cloneProfile(source: ProfileDescriptor, targetId: string, options?: ProfileCloneOptions): ProfileDescriptor;
    /**
     * Generates a signed export bundle for a profile descriptor.
     */
    exportBundle(profile: ProfileDescriptor): ProfileExportBundle;
    /**
     * Verifies and imports a signed profile export bundle.
     */
    verifyAndImportBundle(bundle: ProfileExportBundle): {
        valid: boolean;
        profile?: ProfileDescriptor;
        error?: string;
    };
    /**
     * Synthesizes a byte-stable, prefix-cache-friendly profile context frame for LLM prompts.
     */
    renderProfileContext(profile: ProfileDescriptor, inheritanceChain?: readonly string[]): string;
}
