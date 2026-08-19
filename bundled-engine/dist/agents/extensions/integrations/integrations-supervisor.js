/**
 * integrations-supervisor.ts
 *
 * Supervisor orchestrator for the Enterprise Integrations Hub Subsystem (Phase 96 / ADR-126).
 * Governs service connection lifecycles, unified cross-service queries, recipe automations,
 * sandbox dataset seeding, and health matrix telemetry.
 */
import { BroccoliIntegrationsSubstrate } from "../../../sessions/extensions/integrations/broccoli-integrations-substrate.js";
import { DeterministicIntegrationsEngine } from "../../../tooling/extensions/integrations/deterministic-integrations-engine.js";
export class IntegrationsSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
        this.seedDefaults();
    }
    seedDefaults() {
        // Seed default recipes
        for (const r of this.engine.getDefaultRecipes()) {
            this.substrate.upsertRecipe(r);
        }
        // Seed sandbox dataset
        this.seedSandboxData();
    }
    seedSandboxData() {
        const data = this.engine.generateSandboxDataset();
        for (const i of data.issues)
            this.substrate.upsertIssue(i);
        for (const c of data.customers)
            this.substrate.upsertCustomer(c);
        for (const a of data.alerts)
            this.substrate.upsertAlert(a);
        for (const d of data.documents)
            this.substrate.upsertDocument(d);
    }
    isSkillEnabled() {
        return this.substrate.getConfig().enabled;
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    updateConfig(updates) {
        return this.substrate.updateConfig(updates);
    }
    listCatalog() {
        return this.engine.getCatalog();
    }
    // --- Connection Management ---
    connectService(provider, name, _credentials, isMock = true) {
        const cfg = this.substrate.getConfig();
        if (!cfg.enabled) {
            return { success: false, error: "Enterprise Integrations Hub is currently DISABLED by user policy (Fail-Closed)." };
        }
        if (!cfg.allowedProviders.includes(provider)) {
            return { success: false, error: `Provider '${provider}' is not in the allowed providers whitelist.` };
        }
        const catEntry = this.engine.getCatalogEntry(provider);
        const category = catEntry?.category || "developer_tools";
        const displayName = name || catEntry?.displayName || provider;
        const connectionId = `conn_${provider}_${Date.now()}`;
        const conn = {
            connectionId,
            provider,
            name: displayName,
            category,
            authType: "api_key",
            isConnected: true,
            isMock,
            rateLimitPerMinute: cfg.rateLimitPerMinute,
            totalRequests: 1,
            lastSyncAt: Date.now(),
            errorCount: 0,
            createdAt: Date.now(),
        };
        this.substrate.upsertConnection(conn);
        this.substrate.recordAuditLog({
            logId: `log_${Date.now()}`,
            connectionId,
            provider,
            endpoint: "/auth/connect",
            method: "POST",
            statusCode: 200,
            latencyMs: 1.8,
            timestamp: Date.now(),
        });
        return { success: true, connection: conn };
    }
    disconnectService(connectionId) {
        return this.substrate.removeConnection(connectionId);
    }
    listConnections() {
        return this.substrate.listConnections();
    }
    // --- Unified Cross-Service Queries ---
    queryUnifiedIssues(service, query) {
        let list = this.substrate.listIssues(service);
        if (query) {
            const q = query.toLowerCase();
            list = list.filter((i) => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
        }
        return list;
    }
    createUnifiedIssue(issueData) {
        if (!this.isSkillEnabled()) {
            return { success: false, error: "Integrations Hub is disabled." };
        }
        const id = `iss_${issueData.sourceService || "linear"}_${Date.now()}`;
        const issue = {
            id,
            title: issueData.title || "Untitled Issue",
            description: issueData.description || "",
            status: issueData.status || "TODO",
            priority: issueData.priority || "MEDIUM",
            assignee: issueData.assignee || "unassigned",
            labels: issueData.labels || ["lumi-created"],
            url: issueData.url || `https://${issueData.sourceService || "linear"}.app/issue/${id}`,
            sourceService: issueData.sourceService || "linear",
            sourceId: issueData.sourceId || id,
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        this.substrate.upsertIssue(issue);
        return { success: true, issue };
    }
    queryUnifiedCustomers(service, query) {
        let list = this.substrate.listCustomers(service);
        if (query) {
            const q = query.toLowerCase();
            list = list.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
        }
        return list;
    }
    queryUnifiedAlerts(service) {
        return this.substrate.listAlerts(service);
    }
    queryUnifiedDocuments(service, query) {
        let list = this.substrate.listDocuments(service);
        if (query) {
            const q = query.toLowerCase();
            list = list.filter((d) => d.title.toLowerCase().includes(q) || d.excerpt.toLowerCase().includes(q));
        }
        return list;
    }
    // --- Recipes ---
    listRecipes() {
        return this.substrate.listRecipes();
    }
    executeRecipe(recipeId, customInputs = {}) {
        if (!this.isSkillEnabled()) {
            return { success: false, error: "Integrations Hub is disabled." };
        }
        const recipe = this.substrate.getRecipe(recipeId);
        if (!recipe) {
            return { success: false, error: `Recipe '${recipeId}' not found.` };
        }
        const result = this.engine.executeRecipe(recipe, customInputs);
        this.substrate.recordRecipeExecution(result);
        return { success: true, result };
    }
    // --- Provider Deep-Dive Queries ---
    queryGithub(action = "list_prs", params = {}) {
        const issues = this.substrate.listIssues("github");
        return {
            success: true,
            action,
            repository: params.repo || "lumi/lumi-new",
            totalIssues: issues.length,
            issues,
            pullRequests: [
                { number: 42, title: "feat: Omnichannel Messaging & Enterprise Integrations Hub", author: "bozoegg", status: "OPEN", draft: false, checksPassing: true },
                { number: 41, title: "perf: 16MB contiguous slab zero-GC memory optimization", author: "alex_dev", status: "MERGED", draft: false, checksPassing: true },
            ],
            defaultBranch: "main",
        };
    }
    queryLinear(action = "list_issues", params = {}) {
        const issues = this.substrate.listIssues("linear");
        return {
            success: true,
            action,
            team: params.team || "ENG",
            activeCycle: { number: 18, name: "Sprint 18 - Sovereign Solidification", progressPercent: 78 },
            totalIssues: issues.length,
            issues,
        };
    }
    queryNotion(action = "search", params = {}) {
        const docs = this.queryUnifiedDocuments("notion", params.query ? String(params.query) : undefined);
        return {
            success: true,
            action,
            totalDocuments: docs.length,
            documents: docs,
            databases: [
                { id: "db_specs_01", title: "Product & Architecture Specifications", rowCount: docs.length },
                { id: "db_roadmap_02", title: "Engineering Roadmap", rowCount: 12 },
            ],
        };
    }
    manageStripe(action = "list_customers", params = {}) {
        const customers = this.substrate.listCustomers("stripe");
        return {
            success: true,
            action,
            totalCustomers: customers.length,
            customers,
            balance: { availableUsd: 48920.5, pendingUsd: 3420.0, currency: "usd" },
            activeSubscriptionsCount: 42,
        };
    }
    querySupabase(action = "list_tables", params = {}) {
        return {
            success: true,
            action,
            projectRef: params.projectRef || "lumi-prod-db",
            tables: [
                { name: "users", rowCount: 1420, columns: ["id", "email", "created_at", "role"] },
                { name: "organization_members", rowCount: 3890, columns: ["id", "org_id", "user_id", "access_level"] },
                { name: "audit_events", rowCount: 89400, columns: ["id", "event_type", "payload", "timestamp"] },
            ],
        };
    }
    inspectSentry(action = "list_issues", params = {}) {
        const alerts = this.substrate.listAlerts("sentry");
        return {
            success: true,
            action,
            project: params.project || "lumi-engine-node",
            totalIssues: alerts.length,
            issues: alerts,
            crashFreeSessionPercent: 99.94,
        };
    }
    manageVercel(action = "list_deployments", params = {}) {
        return {
            success: true,
            action,
            projectName: params.project || "lumi-web-app",
            deployments: [
                { id: "dpl_live_99", url: "https://lumi.ai", state: "READY", target: "production", createdAt: Date.now() - 3600000 },
                { id: "dpl_preview_98", url: "https://pr-42.lumi.ai", state: "READY", target: "preview", createdAt: Date.now() - 7200000 },
            ],
            customDomains: ["lumi.ai", "app.lumi.ai"],
        };
    }
    // --- Platform Health Telemetry ---
    inspectPlatformHealth() {
        const cfg = this.substrate.getConfig();
        const connections = this.substrate.listConnections();
        const auditLogs = this.substrate.listAuditLogs();
        const providers = cfg.allowedProviders.map((p) => {
            const conn = connections.find((c) => c.provider === p);
            const isConn = !!(conn && conn.isConnected && cfg.enabled);
            const isMock = conn?.isMock ?? true;
            const logs = auditLogs.filter((l) => l.provider === p);
            const totalReq = conn?.totalRequests || (isConn ? 1 : 0);
            const errCount = conn?.errorCount || 0;
            const uptime = totalReq > 0 ? Math.max(0, 100 - (errCount / totalReq) * 100) : 100;
            return {
                provider: p,
                displayName: this.engine.getCatalogEntry(p)?.displayName || p,
                isConnected: isConn,
                isMock,
                latencyMs: isMock ? 0.4 : 12.5,
                uptimePercent: uptime,
                totalRequests: totalReq,
                errorCount: errCount,
                lastSyncAt: conn?.lastSyncAt || (isConn ? Date.now() : undefined),
            };
        });
        const activeCount = providers.filter((p) => p.isConnected).length;
        const totalRequests = providers.reduce((acc, p) => acc + p.totalRequests, 0);
        const totalErrors = providers.reduce((acc, p) => acc + p.errorCount, 0);
        const errorRate = totalRequests > 0 ? (totalErrors / totalRequests) * 100 : 0;
        return {
            totalConnected: activeCount,
            overallStatus: !cfg.enabled ? "DEGRADED" : errorRate > 5 ? "CRITICAL" : "HEALTHY",
            providers,
            totalRequests,
            errorRatePercent: errorRate,
            timestamp: Date.now(),
        };
    }
    getStats() {
        const snap = this.substrate.exportSnapshot();
        return {
            totalConnections: snap.totalConnections,
            totalIssues: snap.totalIssues,
            totalCustomers: snap.totalCustomers,
            totalAlerts: snap.totalAlerts,
            totalDocuments: snap.totalDocuments,
            totalRecipes: snap.totalRecipes,
        };
    }
    getConnection(connectionId) {
        return this.substrate.getConnection(connectionId);
    }
    getServiceCatalog() {
        return this.engine.getCatalog();
    }
    queryIssues(filter) {
        let list = this.substrate.listIssues(filter?.provider);
        if (filter?.status)
            list = list.filter((i) => i.status === filter.status);
        if (filter?.priority)
            list = list.filter((i) => i.priority === filter.priority);
        return list;
    }
    createIssue(provider, title, description = "", priority = "MEDIUM") {
        return this.createUnifiedIssue({ sourceService: provider, title, description, priority });
    }
    updateIssue(issueId, updates) {
        const issue = this.substrate.getIssue(issueId);
        if (!issue)
            return { success: false, error: `Issue '${issueId}' not found` };
        const updated = {
            ...issue,
            status: updates.status || issue.status,
            priority: updates.priority || issue.priority,
            updatedAt: Date.now(),
        };
        this.substrate.upsertIssue(updated);
        return { success: true, issue: updated };
    }
    queryCustomers(service, query) {
        return this.queryUnifiedCustomers(service, query);
    }
    queryAlerts(level, service) {
        let list = this.queryUnifiedAlerts(service);
        if (level)
            list = list.filter((a) => a.level === level);
        return list;
    }
    queryDocuments(query, service) {
        return this.queryUnifiedDocuments(service, query);
    }
    installRecipe(recipeId) {
        const recipe = this.substrate.getRecipe(recipeId);
        if (!recipe)
            return { success: false, error: `Recipe '${recipeId}' not found` };
        const updated = { ...recipe, isInstalled: true };
        this.substrate.upsertRecipe(updated);
        return { success: true, recipe: updated };
    }
    listRecipeExecutions(recipeId) {
        return this.substrate.listRecipeExecutions(recipeId);
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedConnections(groupBy, sortBy, direction) {
        return this.substrate.getGroupedConnections(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryIntegrationsDsl(query);
    }
    bulkPurge(connectionIds) {
        return this.substrate.bulkPurgeConnections(connectionIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getSubstrate() {
        return this.substrate;
    }
    getEngine() {
        return this.engine;
    }
}
