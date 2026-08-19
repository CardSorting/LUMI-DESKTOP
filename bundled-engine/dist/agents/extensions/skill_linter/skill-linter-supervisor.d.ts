/**
 * skill-linter-supervisor.ts
 *
 * Master supervisor coordinating skill package audits, report caching in substrate,
 * frontmatter validation, health matrix audits, and quality metrics tracking (Phase 135 / ADR-111 / Target #75).
 */
import type { BroccoliSkillLinterSubstrate } from "../../../sessions/extensions/skill_linter/broccoli-skill-linter-substrate.js";
import type { DeterministicSkillLinterEngine } from "./deterministic-skill-linter-engine.js";
import type { SkillLinterConfig, SkillLinterDslQueryFilter, SkillLinterGroupBy, SkillLinterHealthAuditReport, SkillLinterMetricsReport, SkillLinterSortBy, SkillLinterSortDirection, SkillLintReport } from "../../../core/contracts/skill-linter.contracts.js";
export declare class SkillLinterSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliSkillLinterSubstrate, engine: DeterministicSkillLinterEngine);
    getSubstrate(): BroccoliSkillLinterSubstrate;
    getEngine(): DeterministicSkillLinterEngine;
    configure(config: Partial<SkillLinterConfig>): void;
    getConfig(): SkillLinterConfig;
    getMetrics(): SkillLinterMetricsReport;
    auditHealth(): SkillLinterHealthAuditReport;
    getReport(skillName: string): SkillLintReport | undefined;
    getAllReports(): SkillLintReport[];
    listReports(): readonly SkillLintReport[];
    /**
     * Performs a comprehensive lint of a skill package or raw markdown string.
     */
    lintSkill(params: {
        skillName: string;
        rawContent: string;
        dirName?: string;
        filesInDir?: string[];
        scriptContents?: Record<string, string>;
    }): SkillLintReport;
    /**
     * Fast validation of a skill prompt description for budget compliance.
     */
    validateDescription(description: string): {
        isValid: boolean;
        warnings: string[];
    };
    getGroupedReports(groupBy?: SkillLinterGroupBy, sortBy?: SkillLinterSortBy, direction?: SkillLinterSortDirection): readonly import("../../../core/contracts/skill-linter.contracts.js").SkillLinterGroupedLane[];
    queryDsl(query: SkillLinterDslQueryFilter | string): readonly SkillLintReport[];
    bulkPurge(skillNames: readonly string[]): import("../../../core/contracts/skill-linter.contracts.js").SkillLinterBulkMutationResult;
    bulkPurgeInvalid(): import("../../../core/contracts/skill-linter.contracts.js").SkillLinterBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
