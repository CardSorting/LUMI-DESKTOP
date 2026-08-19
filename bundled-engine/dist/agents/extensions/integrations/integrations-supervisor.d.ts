/**
 * integrations-supervisor.ts
 *
 * Supervisor orchestrator for the Enterprise Integrations Hub Subsystem (Phase 96 / ADR-126).
 * Governs service connection lifecycles, unified cross-service queries, recipe automations,
 * sandbox dataset seeding, and health matrix telemetry.
 */
import type { IntegrationConnection, IntegrationProviderType, IntegrationRecipe, IntegrationsHealthMatrix, IntegrationsSkillConfig, ServiceCatalogEntry, UnifiedAlert, UnifiedCustomer, UnifiedDocument, UnifiedIssue, WorkflowExecutionResult, IssuePriority, IssueStatus } from "../../../core/contracts/integrations.contracts.js";
import { BroccoliIntegrationsSubstrate } from "../../../sessions/extensions/integrations/broccoli-integrations-substrate.js";
import { DeterministicIntegrationsEngine } from "../../../tooling/extensions/integrations/deterministic-integrations-engine.js";
export declare class IntegrationsSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliIntegrationsSubstrate, engine: DeterministicIntegrationsEngine);
    private seedDefaults;
    seedSandboxData(): void;
    isSkillEnabled(): boolean;
    getConfig(): IntegrationsSkillConfig;
    updateConfig(updates: Partial<IntegrationsSkillConfig>): IntegrationsSkillConfig;
    listCatalog(): readonly ServiceCatalogEntry[];
    connectService(provider: IntegrationProviderType, name?: string, _credentials?: Record<string, unknown>, isMock?: boolean): {
        success: boolean;
        connection?: IntegrationConnection;
        error?: string;
    };
    disconnectService(connectionId: string): boolean;
    listConnections(): readonly IntegrationConnection[];
    queryUnifiedIssues(service?: IntegrationProviderType, query?: string): readonly UnifiedIssue[];
    createUnifiedIssue(issueData: Partial<UnifiedIssue>): {
        success: boolean;
        issue?: UnifiedIssue;
        error?: string;
    };
    queryUnifiedCustomers(service?: IntegrationProviderType, query?: string): readonly UnifiedCustomer[];
    queryUnifiedAlerts(service?: IntegrationProviderType): readonly UnifiedAlert[];
    queryUnifiedDocuments(service?: IntegrationProviderType, query?: string): readonly UnifiedDocument[];
    listRecipes(): readonly IntegrationRecipe[];
    executeRecipe(recipeId: string, customInputs?: Record<string, unknown>): {
        success: boolean;
        result?: WorkflowExecutionResult;
        error?: string;
    };
    queryGithub(action?: string, params?: Record<string, unknown>): Record<string, unknown>;
    queryLinear(action?: string, params?: Record<string, unknown>): Record<string, unknown>;
    queryNotion(action?: string, params?: Record<string, unknown>): Record<string, unknown>;
    manageStripe(action?: string, params?: Record<string, unknown>): Record<string, unknown>;
    querySupabase(action?: string, params?: Record<string, unknown>): Record<string, unknown>;
    inspectSentry(action?: string, params?: Record<string, unknown>): Record<string, unknown>;
    manageVercel(action?: string, params?: Record<string, unknown>): Record<string, unknown>;
    inspectPlatformHealth(): IntegrationsHealthMatrix;
    getStats(): {
        totalConnections: number;
        totalIssues: number;
        totalCustomers: number;
        totalAlerts: number;
        totalDocuments: number;
        totalRecipes: number;
    };
    getConnection(connectionId: string): IntegrationConnection | undefined;
    getServiceCatalog(): readonly ServiceCatalogEntry[];
    queryIssues(filter?: {
        provider?: IntegrationProviderType;
        status?: IssueStatus;
        priority?: IssuePriority;
    }): readonly UnifiedIssue[];
    createIssue(provider: IntegrationProviderType, title: string, description?: string, priority?: IssuePriority): {
        success: boolean;
        issue?: UnifiedIssue;
        error?: string;
    };
    updateIssue(issueId: string, updates: {
        status?: IssueStatus;
        priority?: IssuePriority;
    }): {
        success: boolean;
        error: string;
        issue?: undefined;
    } | {
        success: boolean;
        issue: UnifiedIssue;
        error?: undefined;
    };
    queryCustomers(service?: IntegrationProviderType, query?: string): readonly UnifiedCustomer[];
    queryAlerts(level?: string, service?: IntegrationProviderType): readonly UnifiedAlert[];
    queryDocuments(query?: string, service?: IntegrationProviderType): readonly UnifiedDocument[];
    installRecipe(recipeId: string): {
        success: boolean;
        error: string;
        recipe?: undefined;
    } | {
        success: boolean;
        recipe: IntegrationRecipe;
        error?: undefined;
    };
    listRecipeExecutions(recipeId?: string): readonly WorkflowExecutionResult[];
    auditHealth(): import("../../../core/contracts/integrations.contracts.js").IntegrationsHealthAuditReport;
    getMetrics(): import("../../../core/contracts/integrations.contracts.js").IntegrationsMetricsReport;
    getGroupedConnections(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/integrations.contracts.js").IntegrationsGroupedLane[];
    queryDsl(query: any): readonly IntegrationConnection[];
    bulkPurge(connectionIds: readonly string[]): import("../../../core/contracts/integrations.contracts.js").IntegrationsBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliIntegrationsSubstrate;
    getEngine(): DeterministicIntegrationsEngine;
}
