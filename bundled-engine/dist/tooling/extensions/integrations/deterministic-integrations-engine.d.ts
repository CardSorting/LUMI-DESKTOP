/**
 * deterministic-integrations-engine.ts
 *
 * Deterministic service request router, cross-service schema normalizer,
 * multi-step workflow recipe runner, and sandbox mock seed generator (Phase 96 / ADR-126).
 */
import type { IntegrationProviderType, IntegrationRecipe, ServiceCatalogEntry, UnifiedAlert, UnifiedCustomer, UnifiedDocument, UnifiedIssue, WorkflowExecutionResult } from "../../../core/contracts/integrations.contracts.js";
export declare class DeterministicIntegrationsEngine {
    private readonly rateLimitBuckets;
    private readonly serviceCatalog;
    private readonly defaultRecipes;
    getCatalog(): readonly ServiceCatalogEntry[];
    getCatalogEntry(provider: IntegrationProviderType): ServiceCatalogEntry | undefined;
    getDefaultRecipes(): readonly IntegrationRecipe[];
    /**
     * Generates deterministic mock seed data for offline / sandbox testing.
     */
    generateSandboxDataset(): {
        issues: readonly UnifiedIssue[];
        customers: readonly UnifiedCustomer[];
        alerts: readonly UnifiedAlert[];
        documents: readonly UnifiedDocument[];
    };
    /**
     * Executes a multi-step workflow recipe sequentially.
     */
    executeRecipe(recipe: IntegrationRecipe, customInputs?: Record<string, unknown>): WorkflowExecutionResult;
    /**
     * Token bucket rate limiter.
     */
    checkRateLimit(key: string, limitPerMinute?: number): {
        allowed: boolean;
        remaining: number;
        retryAfterMs?: number;
    };
    formatConnection(conn: import("../../../core/contracts/integrations.contracts.js").IntegrationConnection): string;
    formatRecipe(recipe: IntegrationRecipe): string;
    formatIssue(issue: UnifiedIssue): string;
}
