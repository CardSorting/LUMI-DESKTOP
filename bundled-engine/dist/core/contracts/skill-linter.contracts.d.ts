/**
 * skill-linter.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Deterministic Skill Tree Linter,
 * Frontmatter Conventions Verifier & Anti-Scaffolding Guard Subsystem (Phase 135 / ADR-111 / Target #75).
 */
export type SkillLintSeverity = "error" | "warning" | "info";
export type SkillLintRuleCode = "BANNED_SHELL_TOOL" | "MARKETING_BUZZWORD" | "NAME_DIR_MISMATCH" | "FORBIDDEN_SCAFFOLDING" | "MISSING_PLATFORM_GATE" | "DANGLING_REFERENCE" | "DESCRIPTION_LENGTH" | "SCHEMA_VIOLATION";
export interface SkillLintFinding {
    ruleCode: SkillLintRuleCode;
    severity: SkillLintSeverity;
    message: string;
    file?: string;
    line?: number;
    suggestedFix?: string;
}
export interface SkillLintReport {
    skillName: string;
    skillDir?: string;
    isValid: boolean;
    findings: SkillLintFinding[];
    errorCount: number;
    warningCount: number;
    auditDurationMs: number;
    timestamp: number;
}
export interface SkillLinterConfig {
    enabled: boolean;
    blockOnError: boolean;
    checkShellUtilities: boolean;
    checkMarketingWords: boolean;
    checkForbiddenFiles: boolean;
    checkPlatformGates: boolean;
}
export interface SkillLinterMetrics {
    totalSkillsAudited: number;
    cleanSkillsCount: number;
    totalErrorsFound: number;
    totalWarningsFound: number;
    lastAuditDurationMs: number;
}
export interface SkillLinterWorkspaceSnapshot {
    snapshotId: string;
    timestamp: number;
    config: SkillLinterConfig;
    reports: SkillLintReport[];
    metrics: SkillLinterMetrics;
}
export declare const DEFAULT_SKILL_LINTER_CONFIG: SkillLinterConfig;
export declare const SHELL_UTIL_TO_TOOL_MAP: Record<string, string>;
export declare const MARKETING_BUZZWORDS: string[];
export declare const FORBIDDEN_SCAFFOLDING_FILES: string[];
export interface SkillLintReportRow {
    skillName: string;
    skillDir: string;
    isValid: boolean;
    errorCount: number;
    warningCount: number;
    findingsCount: number;
    auditDurationMs: number;
    timestamp: number;
    [key: string]: unknown;
}
export interface SkillLintFindingRow {
    id: string;
    skillName: string;
    ruleCode: SkillLintRuleCode;
    severity: SkillLintSeverity;
    message: string;
    file?: string;
    line?: number;
    suggestedFix?: string;
    timestamp: number;
    [key: string]: unknown;
}
export interface SkillLintAuditRow {
    auditId: string;
    totalSkills: number;
    cleanSkills: number;
    totalErrors: number;
    totalWarnings: number;
    healthStatus: SkillLinterHealthStatus;
    timestamp: number;
    [key: string]: unknown;
}
export type SkillLinterHealthStatus = "optimal" | "healthy" | "degraded" | "critical";
export interface SkillLinterHealthAuditReport {
    totalSkillsAudited: number;
    cleanSkillsCount: number;
    totalErrorsFound: number;
    totalWarningsFound: number;
    complianceRatePercent: number;
    healthStatus: SkillLinterHealthStatus;
    recommendations: string[];
}
export interface SkillLinterMetricsReport {
    totalSkillsAudited: number;
    cleanSkillsCount: number;
    totalErrorsFound: number;
    totalWarningsFound: number;
    avgAuditDurationMs: number;
    errorsByRuleCode: Record<string, number>;
    reportsByStatus: Record<string, number>;
}
export type SkillLinterGroupBy = "status" | "ruleCode" | "severity" | "directory";
export type SkillLinterSortBy = "timestamp" | "skillName" | "errors" | "warnings";
export type SkillLinterSortDirection = "asc" | "desc";
export interface SkillLinterGroupedLane {
    key: string;
    title: string;
    count: number;
    reports: readonly SkillLintReport[];
}
export interface SkillLinterDslQueryFilter {
    rawQuery?: string;
    valid?: boolean;
    ruleCode?: SkillLintRuleCode;
    severity?: SkillLintSeverity;
    skillName?: string;
    textTerms?: string[];
}
export interface SkillLinterMutationUndoRecord {
    mutationType: "add_report" | "bulk_purge" | "clear" | "config_change";
    previousSnapshot: SkillLinterWorkspaceSnapshot;
    nextSnapshot: SkillLinterWorkspaceSnapshot;
    timestampMs: number;
}
export interface SkillLinterBulkMutationResult {
    matchedCount: number;
    modifiedCount: number;
    affectedSkillNames: readonly string[];
}
export interface IBroccoliSkillLinterSubstrate {
    recordReport(report: SkillLintReport): void;
    getReport(skillName: string): SkillLintReport | undefined;
    listReports(): readonly SkillLintReport[];
    removeReport(skillName: string): boolean;
    clear(): void;
    auditHealth(): SkillLinterHealthAuditReport;
    getMetrics(): SkillLinterMetricsReport;
    getGroupedReports(groupBy?: SkillLinterGroupBy, sortBy?: SkillLinterSortBy, direction?: SkillLinterSortDirection): readonly SkillLinterGroupedLane[];
    queryReportsDsl(query: SkillLinterDslQueryFilter | string): readonly SkillLintReport[];
    bulkPurgeReports(skillNames: readonly string[]): SkillLinterBulkMutationResult;
    bulkPurgeInvalid(): SkillLinterBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): SkillLinterWorkspaceSnapshot;
    importSnapshot(snapshot: SkillLinterWorkspaceSnapshot): void;
}
