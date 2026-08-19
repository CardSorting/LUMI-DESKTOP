/**
 * broccoli-integrations-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for active integrations, unified issues,
 * customers, alerts, documents, recipes, and audit logs (Phase 96 / ADR-126 / Target #72).
 */
import type { IBroccoliIntegrationsSubstrate, IntegrationAuditLog, IntegrationConnection, IntegrationProviderType, IntegrationRecipe, IntegrationsBulkMutationResult, IntegrationsDslQueryFilter, IntegrationsGroupBy, IntegrationsGroupedLane, IntegrationsHealthAuditReport, IntegrationsMetricsReport, IntegrationsSkillConfig, IntegrationsSortBy, IntegrationsSortDirection, IntegrationsSubstrateSnapshot, UnifiedAlert, UnifiedCustomer, UnifiedDocument, UnifiedIssue, WorkflowExecutionResult } from "../../../core/contracts/integrations.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliIntegrationsSubstrate implements IBroccoliIntegrationsSubstrate {
    private connections;
    private issues;
    private customers;
    private alerts;
    private documents;
    private recipes;
    private auditLogs;
    private recipeExecutions;
    private config;
    private readonly maxLedgerCapacity;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private connectionsTable?;
    private issuesTable?;
    private recipesTable?;
    private auditsTable?;
    constructor(initialConfig?: Partial<IntegrationsSkillConfig>, dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    getConfig(): IntegrationsSkillConfig;
    updateConfig(updates: Partial<IntegrationsSkillConfig>): IntegrationsSkillConfig;
    upsertConnection(conn: IntegrationConnection): IntegrationConnection;
    getConnection(connectionId: string): IntegrationConnection | undefined;
    getConnectionByProvider(provider: IntegrationProviderType): IntegrationConnection | undefined;
    listConnections(): readonly IntegrationConnection[];
    deleteConnection(connectionId: string): boolean;
    removeConnection(connectionId: string): boolean;
    upsertIssue(issue: UnifiedIssue): UnifiedIssue;
    getIssue(id: string): UnifiedIssue | undefined;
    listIssues(provider?: IntegrationProviderType): readonly UnifiedIssue[];
    upsertCustomer(customer: UnifiedCustomer): UnifiedCustomer;
    getCustomer(customerId: string): UnifiedCustomer | undefined;
    listCustomers(provider?: IntegrationProviderType): readonly UnifiedCustomer[];
    upsertAlert(alert: UnifiedAlert): UnifiedAlert;
    getAlert(alertId: string): UnifiedAlert | undefined;
    listAlerts(provider?: IntegrationProviderType): readonly UnifiedAlert[];
    upsertDocument(doc: UnifiedDocument): UnifiedDocument;
    getDocument(docId: string): UnifiedDocument | undefined;
    listDocuments(provider?: IntegrationProviderType): readonly UnifiedDocument[];
    upsertRecipe(recipe: IntegrationRecipe): IntegrationRecipe;
    getRecipe(recipeId: string): IntegrationRecipe | undefined;
    listRecipes(): readonly IntegrationRecipe[];
    recordRecipeExecution(result: WorkflowExecutionResult): void;
    listRecipeExecutions(recipeId?: string): readonly WorkflowExecutionResult[];
    recordAuditLog(log: IntegrationAuditLog): void;
    listAuditLogs(): readonly IntegrationAuditLog[];
    auditHealth(): IntegrationsHealthAuditReport;
    getMetrics(): IntegrationsMetricsReport;
    getGroupedConnections(groupBy?: IntegrationsGroupBy, sortBy?: IntegrationsSortBy, direction?: IntegrationsSortDirection): readonly IntegrationsGroupedLane[];
    queryIntegrationsDsl(query: IntegrationsDslQueryFilter | string): readonly IntegrationConnection[];
    private parseDslQuery;
    bulkPurgeConnections(connectionIds: readonly string[]): IntegrationsBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): IntegrationsSubstrateSnapshot;
    importSnapshot(snapshot: IntegrationsSubstrateSnapshot): void;
    clear(): void;
}
