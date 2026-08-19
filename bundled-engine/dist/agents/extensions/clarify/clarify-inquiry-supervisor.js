/**
 * clarify-inquiry-supervisor.ts
 *
 * Master Clarification Supervisor managing interactive multi-choice inquiries,
 * user disambiguation bridges, grill-me interviews, decision-tree traversals,
 * auto-resolution fallbacks, and SLA health audits (Phase 85 / ADR-037).
 */
import { DeterministicClarifyEngine } from "../../../tooling/extensions/clarify/deterministic-clarify-engine.js";
import { BroccoliClarifySubstrate } from "../../../sessions/extensions/clarify/broccoli-clarify-substrate.js";
export class ClarifyInquirySupervisor {
    engine;
    substrate;
    currentFrame;
    constructor(engine, substrate) {
        this.engine = engine;
        this.substrate = substrate;
        this.currentFrame = 1;
    }
    setFrameIndex(frame) {
        this.currentFrame = frame;
    }
    /**
     * Prompts the user with a structured clarifying question and records it.
     */
    askQuestion(question, choicesRaw, mode = "single_select", timeoutMs, options = {}) {
        const inquiry = this.engine.createInquiry(question, undefined, choicesRaw, mode, timeoutMs, this.currentFrame, options);
        this.substrate.recordInquiry(inquiry);
        return inquiry;
    }
    /**
     * Resolves an inquiry with choice selections.
     */
    resolveInquiry(inquiryId, selectedChoiceIds, writeInResponse, resolvedBy = "user", explanation) {
        const resolution = this.engine.resolveInquiry(inquiryId, selectedChoiceIds, writeInResponse, resolvedBy, explanation);
        this.substrate.recordResolution(resolution);
        return resolution;
    }
    /**
     * Evaluates and applies auto-resolution policy.
     */
    autoResolve(inquiryId) {
        const resolution = this.engine.evaluateAutoPolicy(inquiryId);
        if (resolution) {
            this.substrate.recordResolution(resolution);
        }
        return resolution;
    }
    /**
     * Grill-Me interview session starter: creates an interactive multi-step decision tree.
     */
    startGrillMeInterview(title, rootQuestion, rootChoices) {
        const rootInq = this.askQuestion(rootQuestion, rootChoices, "single_select", undefined, {
            category: "requirements",
            priority: "high",
            tags: ["grill-me", "interview"],
        });
        return this.substrate.createDecisionTree(title, rootInq.id);
    }
    stepDecisionTree(treeId, inquiryId, selectedChoiceId) {
        const ok = this.substrate.stepDecisionTree(treeId, inquiryId, selectedChoiceId);
        if (ok) {
            this.engine.stepDecisionTree(treeId, inquiryId, selectedChoiceId);
        }
        return ok;
    }
    getDecisionTree(treeId) {
        return this.substrate.getDecisionTree(treeId);
    }
    listDecisionTrees() {
        return this.substrate.listDecisionTrees();
    }
    // ---------------------------------------------------------------------------
    // Queries & Diagnostics
    // ---------------------------------------------------------------------------
    getInquiry(id) {
        return this.substrate.getInquiry(id);
    }
    getResolution(inquiryId) {
        return this.substrate.getResolution(inquiryId);
    }
    listInquiries(limit = 20) {
        return this.substrate.listInquiries(limit);
    }
    listResolutions(limit = 20) {
        return this.substrate.listResolutions(limit);
    }
    updateInquiryStatus(id, status) {
        return this.substrate.updateInquiryStatus(id, status);
    }
    auditHealth() {
        return this.substrate.auditClarifyHealth();
    }
    getMetrics() {
        return this.substrate.getClarifyMetrics();
    }
    getGroupedInquiries(groupBy, sortBy, direction) {
        return this.substrate.getGroupedInquiries(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryInquiriesDsl(query);
    }
    bulkResolve(inquiryIds, defaultChoiceId) {
        return this.substrate.bulkResolveInquiries(inquiryIds, defaultChoiceId);
    }
    bulkCancel(inquiryIds) {
        return this.substrate.bulkCancelInquiries(inquiryIds);
    }
    getStats() {
        return this.substrate.exportSnapshot();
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
    getEngine() {
        return this.engine;
    }
    getSubstrate() {
        return this.substrate;
    }
}
