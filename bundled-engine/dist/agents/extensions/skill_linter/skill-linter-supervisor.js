/**
 * skill-linter-supervisor.ts
 *
 * Master supervisor coordinating skill package audits, report caching in substrate,
 * frontmatter validation, health matrix audits, and quality metrics tracking (Phase 135 / ADR-111 / Target #75).
 */
export class SkillLinterSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    getSubstrate() {
        return this.substrate;
    }
    getEngine() {
        return this.engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getReport(skillName) {
        return this.substrate.getReport(skillName);
    }
    getAllReports() {
        return this.substrate.getAllReports();
    }
    listReports() {
        return this.substrate.listReports();
    }
    /**
     * Performs a comprehensive lint of a skill package or raw markdown string.
     */
    lintSkill(params) {
        const config = this.substrate.getConfig();
        const envelope = this.engine.parseSkillContent(params.rawContent);
        envelope.filesInDir = params.filesInDir;
        envelope.scriptContents = params.scriptContents;
        const report = this.engine.lintSkill(params.skillName, envelope, config, params.dirName);
        this.substrate.storeReport(report);
        return report;
    }
    /**
     * Fast validation of a skill prompt description for budget compliance.
     */
    validateDescription(description) {
        const config = this.substrate.getConfig();
        const report = this.engine.lintSkill("test_skill", {
            name: "test_skill",
            description,
            body: "test body",
        }, config);
        const warnings = report.findings.map((f) => f.message);
        return {
            isValid: report.errorCount === 0,
            warnings,
        };
    }
    getGroupedReports(groupBy, sortBy, direction) {
        return this.substrate.getGroupedReports(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryReportsDsl(query);
    }
    bulkPurge(skillNames) {
        return this.substrate.bulkPurgeReports(skillNames);
    }
    bulkPurgeInvalid() {
        return this.substrate.bulkPurgeInvalid();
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
}
