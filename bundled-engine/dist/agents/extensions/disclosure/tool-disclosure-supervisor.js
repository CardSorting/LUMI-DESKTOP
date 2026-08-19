/**
 * tool-disclosure-supervisor.ts
 *
 * Master Tool Disclosure Supervisor coordinating progressive tool disclosure,
 * dynamic tier evaluation, and deferred tool dispatching (Phase 91 / ADR-043 / Target #83).
 */
import { DeterministicToolDiscloser } from "../../../tooling/extensions/disclosure/deterministic-tool-discloser.js";
import { BroccoliDisclosureSubstrate } from "../../../sessions/extensions/disclosure/broccoli-disclosure-substrate.js";
export class ToolDisclosureSupervisor {
    discloser;
    substrate;
    constructor(discloser, substrate) {
        this.discloser = discloser;
        this.substrate = substrate;
    }
    getSubstrate() {
        return this.substrate;
    }
    getDiscloser() {
        return this.discloser;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    registerTool(tool) {
        this.discloser.registerTool(tool);
        this.substrate.registerTool(tool);
    }
    removeTool(name) {
        return this.substrate.removeTool(name);
    }
    /**
     * Searches the deferred tool catalog.
     */
    searchTools(query, tag, namespace) {
        this.substrate.recordSearch();
        const result = this.discloser.search(query, tag, namespace);
        const config = this.substrate.getConfig();
        if (config.autoActivateOnSearch) {
            for (const tool of result.tools) {
                this.substrate.activateTool(tool.name);
            }
        }
        return result;
    }
    /**
     * Describes a deferred tool in detail.
     */
    describeTool(name) {
        return this.substrate.getTool(name) || this.discloser.getTool(name);
    }
    /**
     * Marks a deferred tool as activated in the session.
     */
    activateTool(name) {
        return this.substrate.activateTool(name);
    }
    deactivateTool(name) {
        return this.substrate.deactivateTool(name);
    }
    /**
     * Returns disclosure tier and active catalog manifest.
     */
    getManifest(tokenBudget = 2000) {
        const manifest = this.discloser.determineDisclosureTier(tokenBudget);
        this.substrate.setActiveTier(manifest.activeTier);
        return manifest;
    }
    /**
     * Returns current workspace snapshot.
     */
    getStats() {
        return this.substrate.exportSnapshot();
    }
    /**
     * Lists all activated tools in the session.
     */
    getActivatedTools() {
        return this.substrate.getActivatedTools();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    getGroupedTools(groupBy, sortBy, direction) {
        return this.substrate.getGroupedTools(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryToolsDsl(query);
    }
    bulkPurge(names) {
        return this.substrate.bulkPurgeTools(names);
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
