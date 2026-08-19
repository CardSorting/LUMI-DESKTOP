/**
 * schema-sanitizer-supervisor.ts
 *
 * Master supervisor managing JSON Schema sanitization before LLM API dispatch,
 * bidirectional argument restoration before tool execution, and metrics aggregation (Phase 139 / ADR-115 / Target #80).
 */
import { PROPERTY_KEY_REGEX } from "../../../core/contracts/schema-sanitizer.contracts.js";
export class SchemaSanitizerSupervisor {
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
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    /**
     * Sanitizes a JSON tool parameters schema for cross-provider compatibility.
     */
    sanitizeToolSchema(rawSchema, schemaName = "unnamed") {
        const config = this.substrate.getConfig();
        const result = this.engine.sanitizeSchema(rawSchema, config);
        const renamedCount = Object.keys(result.renamedKeys).length;
        const nullableCount = result.mutationsApplied.filter((m) => m.includes("nullable")).length;
        const refCount = result.mutationsApplied.filter((m) => m.includes("$ref")).length;
        const combCount = result.mutationsApplied.filter((m) => m.includes("combinator")).length;
        this.substrate.recordSchemaSanitized(renamedCount, nullableCount, refCount, combCount);
        const eventRow = {
            eventId: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            schemaName,
            mutationsApplied: result.mutationsApplied,
            renamedKeyCount: renamedCount,
            warnings: result.warnings,
            timestamp: Date.now(),
        };
        this.substrate.recordEvent(eventRow);
        return result;
    }
    /**
     * Deep-copies and sanitizes an array of LUMI tool definitions.
     */
    sanitizeToolDefinitions(tools) {
        const config = this.substrate.getConfig();
        if (!config.enabled) {
            return [...tools];
        }
        return tools.map((tool) => {
            const sanitized = this.sanitizeToolSchema(tool.parameters, tool.name);
            return {
                ...tool,
                parameters: sanitized.sanitizedSchema,
            };
        });
    }
    /**
     * Maps model-emitted argument keys back to original raw wire names before execution.
     */
    unrenameToolArgs(paramsSchema, args) {
        const unrenamed = this.engine.unrenameToolArgs(paramsSchema, args);
        this.substrate.recordArgumentUnrenamed();
        return unrenamed;
    }
    /**
     * Validates if a property key complies with standard LLM provider key constraints.
     */
    validatePropertyKey(key) {
        return PROPERTY_KEY_REGEX.test(key);
    }
    getGroupedEvents(groupBy, sortBy, direction) {
        return this.substrate.getGroupedEvents(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryEventsDsl(query);
    }
    bulkPurge(ids) {
        return this.substrate.bulkPurgeEvents(ids);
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
