/**
 * fuzzy-matcher-supervisor.ts
 *
 * Master fuzzy matcher supervisor coordinating 9-strategy search and replace,
 * edit idempotency checks, indentation adaptation, Unicode normalization, and execution analytics (Phase 103 / ADR-057).
 */
import { performance } from "node:perf_hooks";
import { DeterministicFuzzyMatcher } from "../../../tooling/extensions/fuzzy/deterministic-fuzzy-matcher.js";
import { BroccoliFuzzySubstrate } from "../../../sessions/extensions/fuzzy/broccoli-fuzzy-substrate.js";
export class FuzzyMatcherSupervisor {
    matcher;
    substrate;
    executionCounter;
    constructor(matcher, substrate) {
        this.matcher = matcher;
        this.substrate = substrate;
        this.executionCounter = 0;
    }
    /**
     * Executes a fuzzy search and replace operation across the 9-strategy cascade.
     */
    findAndReplace(content, oldString, newString, replaceAll = false, options = {}) {
        const start = performance.now();
        const result = this.matcher.findAndReplace(content, oldString, newString, replaceAll, options);
        const duration = performance.now() - start;
        if (result.success && result.strategyUsed && !options.dryRun) {
            this.executionCounter++;
            const record = {
                id: `fuzzy-exec-${this.executionCounter}`,
                timestamp: Date.now(),
                strategyUsed: result.strategyUsed,
                matchCount: result.matchCount,
                oldStringLength: oldString.length,
                newStringLength: newString.length,
                durationMs: duration,
                similarityScore: result.similarityScore ?? 1.0,
            };
            this.substrate.recordExecution(record);
        }
        return result;
    }
    /**
     * Performs a dry-run search and replace without modifying content, generating diff and context windows.
     */
    dryRun(content, oldString, newString, replaceAll = false) {
        return this.findAndReplace(content, oldString, newString, replaceAll, { dryRun: true });
    }
    /**
     * Executes an atomic multi-hunk search and replace operation across the 10-strategy cascade.
     */
    findAndReplaceMulti(content, hunks, options = {}) {
        const start = performance.now();
        const result = this.matcher.findAndReplaceMulti(content, hunks, options);
        const duration = performance.now() - start;
        if (result.success && result.appliedHunks > 0 && !options.dryRun) {
            for (let i = 0; i < result.strategiesUsed.length; i++) {
                this.executionCounter++;
                const record = {
                    id: `fuzzy-exec-multi-${this.executionCounter}`,
                    timestamp: Date.now(),
                    strategyUsed: result.strategiesUsed[i],
                    matchCount: 1,
                    oldStringLength: hunks[i]?.oldString.length || 0,
                    newStringLength: hunks[i]?.newString.length || 0,
                    durationMs: duration / result.appliedHunks,
                    similarityScore: 1.0,
                };
                this.substrate.recordExecution(record);
            }
        }
        return result;
    }
    /**
     * Generates a standard unified diff between original content and new content.
     */
    generateUnifiedDiff(oldText, newText, filename = "file") {
        return this.matcher.generateUnifiedDiff(oldText, newText, filename);
    }
    /**
     * Applies a standard unified diff patch directly to content.
     */
    applyUnifiedPatch(content, patch) {
        return this.matcher.applyUnifiedPatch(content, patch);
    }
    /**
     * Applies standard SEARCH/REPLACE blocks (Aider / LLM convention) to content.
     */
    applySearchReplaceBlocks(content, blockText, options = {}) {
        return this.matcher.applySearchReplaceBlocks(content, blockText, options);
    }
    /**
     * Finds and replaces text centered near an expected line number hint.
     */
    findAndReplaceAtLine(content, oldString, newString, lineHint, lineTolerance = 15, options = {}) {
        return this.matcher.findAndReplaceAtLine(content, oldString, newString, lineHint, lineTolerance, options);
    }
    /**
     * Applies a unified diff patch spanning multiple files in memory.
     */
    applyMultiFileUnifiedPatch(fileContents, multiFilePatch) {
        return this.matcher.applyMultiFileUnifiedPatch(fileContents, multiFilePatch);
    }
    /**
     * Parses git conflict markers from content into structured records.
     */
    parseConflictMarkers(content) {
        return this.matcher.parseConflictMarkers(content);
    }
    /**
     * Resolves git conflict markers deterministically using specified strategy or custom resolver.
     */
    resolveConflictMarkers(content, strategy = "take_ours") {
        return this.matcher.resolveConflictMarkers(content, strategy);
    }
    /**
     * Detects the dominant indentation style (spaces vs tabs, size, confidence) of content.
     */
    detectIndentationStyle(content) {
        return this.matcher.detectIndentationStyle(content);
    }
    /**
     * Harmonizes snippet indentation to proportionally match target document's prevailing style.
     */
    harmonizeIndentation(targetContent, snippet) {
        return this.matcher.harmonizeIndentation(targetContent, snippet);
    }
    /**
     * Snaps character start/end coordinates to the nearest balanced syntax and word boundaries.
     */
    snapToSyntaxBoundaries(content, start, end) {
        return this.matcher.snapToSyntaxBoundaries(content, start, end);
    }
    /**
     * Executes an atomic multi-file transaction across memory file maps with complete rollback on any error.
     */
    applyMultiFileTransaction(fileContents, transactions, options = {}) {
        return this.matcher.applyMultiFileTransaction(fileContents, transactions, options);
    }
    /**
     * Performs a 3-way merge between baseContent, oursContent, and theirsContent.
     */
    threeWayMerge(baseContent, oursContent, theirsContent, options = {}) {
        return this.matcher.threeWayMerge(baseContent, oursContent, theirsContent, options);
    }
    /**
     * Applies an array of LSP-compliant 0-indexed TextEdit objects to content.
     */
    applyLspTextEdits(content, edits) {
        return this.matcher.applyLspTextEdits(content, edits);
    }
    /**
     * Converts fuzzy replacement hunks into standard 0-indexed LSP TextEdit objects.
     */
    fuzzyHunksToLspEdits(content, hunks) {
        return this.matcher.fuzzyHunksToLspEdits(content, hunks);
    }
    /**
     * Applies an LSP WorkspaceEdit across multiple files in memory with atomic rollback.
     */
    applyLspWorkspaceEdit(fileContents, workspaceEdit, options = {}) {
        return this.matcher.applyLspWorkspaceEdit(fileContents, workspaceEdit, options);
    }
    /**
     * Validates structural syntax of a code snippet and auto-repairs unbalanced brackets or unclosed strings.
     */
    validateAndRepairCodeBlock(codeSnippet) {
        return this.matcher.validateAndRepairCodeBlock(codeSnippet);
    }
    /**
     * Computes semantic Jaccard and Levenshtein similarity to rank candidate match spans for a search snippet.
     */
    rankCandidateMatches(content, searchSnippet, limit = 5) {
        return this.matcher.rankCandidateMatches(content, searchSnippet, limit);
    }
    /**
     * Generates a Patience Diff, aligning unique common lines as semantic anchors.
     */
    generatePatienceDiff(oldText, newText, filename = "file", options = {}) {
        return this.matcher.generatePatienceDiff(oldText, newText, filename, options);
    }
    /**
     * Applies a patience diff patch to content.
     */
    applyPatiencePatch(content, patch) {
        return this.matcher.applyPatiencePatch(content, patch);
    }
    /**
     * Matches and replaces code across lexical token streams, ignoring whitespace and formatting variations.
     */
    findAndReplaceTokenStream(content, oldSnippet, newSnippet, options = {}) {
        return this.matcher.findAndReplaceTokenStream(content, oldSnippet, newSnippet, options);
    }
    /**
     * Explains 3-way merge conflicts with structural category analysis and confidence-rated auto-resolutions.
     */
    explainMergeConflict(baseContent, oursContent, theirsContent) {
        return this.matcher.explainMergeConflict(baseContent, oursContent, theirsContent);
    }
    /**
     * Generates a reversible inverse diff that cleanly undoes mutations back to original content.
     */
    generateInversePatch(originalContent, modifiedContent, filename = "file") {
        return this.matcher.generateInversePatch(originalContent, modifiedContent, filename);
    }
    /**
     * Generates a multi-file inverse patch to cleanly revert modifications across an entire workspace.
     */
    generateMultiFileInversePatch(originalFiles, modifiedFiles) {
        return this.matcher.generateMultiFileInversePatch(originalFiles, modifiedFiles);
    }
    /**
     * Restricts fuzzy search and replacement strictly to an enclosing function, class, or block.
     */
    findAndReplaceInScope(content, oldSnippet, newSnippet, options) {
        return this.matcher.findAndReplaceInScope(content, oldSnippet, newSnippet, options);
    }
    /**
     * Fast vector similarity scoring across candidate code windows for large files using N-grams.
     */
    searchByNGramCosineSimilarity(content, searchSnippet, options) {
        return this.matcher.searchByNGramCosineSimilarity(content, searchSnippet, options);
    }
    /**
     * Coordinated whole-word identifier renaming across workspaces with comment/string filters.
     */
    renameSymbolWorkspace(files, oldSymbol, newSymbol, options) {
        return this.matcher.renameSymbolWorkspace(files, oldSymbol, newSymbol, options);
    }
    /**
     * Applies unified diff hunks with dynamic offset drift search and fuzzy similarity tolerance.
     */
    applyUnifiedPatchWithDrift(content, patchText, options) {
        return this.matcher.applyUnifiedPatchWithDrift(content, patchText, options);
    }
    /**
     * Verifies if the requested edit has already landed in the content.
     */
    checkIdempotency(content, oldString, newString) {
        return this.matcher.isAlreadyApplied(content, oldString, newString);
    }
    // ---------------------------------------------------------------------------
    // Dynamic Configuration & Strategy Control
    // ---------------------------------------------------------------------------
    setCustomUnicodeMapping(char, replacement) {
        this.matcher.setCustomUnicodeMapping(char, replacement);
        this.substrate.setCustomUnicodeMapping(char, replacement);
    }
    getUnicodeMap() {
        return this.matcher.getUnicodeMap();
    }
    setSimilarityThreshold(threshold) {
        this.matcher.setSimilarityThreshold(threshold);
        this.substrate.setSimilarityThreshold(threshold);
    }
    getSimilarityThreshold() {
        return this.matcher.getSimilarityThreshold();
    }
    enableStrategy(name) {
        this.matcher.enableStrategy(name);
        this.substrate.setEnabledStrategies(this.matcher.getEnabledStrategies());
    }
    disableStrategy(name) {
        this.matcher.disableStrategy(name);
        this.substrate.setEnabledStrategies(this.matcher.getEnabledStrategies());
    }
    setEnabledStrategies(strategies) {
        this.matcher.setEnabledStrategies(strategies);
        this.substrate.setEnabledStrategies(strategies);
    }
    getEnabledStrategies() {
        return this.matcher.getEnabledStrategies();
    }
    setPreserveIndentation(enabled) {
        this.matcher.setPreserveIndentation(enabled);
        this.substrate.setPreserveIndentation(enabled);
    }
    getPreserveIndentation() {
        return this.matcher.getPreserveIndentation();
    }
    setNormalizeLineEndings(enabled) {
        this.matcher.setNormalizeLineEndings(enabled);
        this.substrate.setNormalizeLineEndings(enabled);
    }
    getNormalizeLineEndings() {
        return this.matcher.getNormalizeLineEndings();
    }
    setPreserveUnicodeForUnchanged(enabled) {
        this.matcher.setPreserveUnicodeForUnchanged(enabled);
        this.substrate.setPreserveUnicodeForUnchanged(enabled);
    }
    getPreserveUnicodeForUnchanged() {
        return this.matcher.getPreserveUnicodeForUnchanged();
    }
    /**
     * Diagnoses why old_string failed to match content, finding similar lines and detecting whitespace issues.
     */
    diagnoseMismatch(oldString, content) {
        return this.matcher.diagnoseMismatch(oldString, content);
    }
    /**
     * Generates a "Did you mean..." hint string for no-match situations.
     */
    formatNoMatchHint(oldString, content) {
        return this.matcher.formatNoMatchHint(oldString, content);
    }
    // ---------------------------------------------------------------------------
    // Analytics & History
    // ---------------------------------------------------------------------------
    getExecutionHistory() {
        return this.substrate.getHistory();
    }
    getStrategyAnalytics() {
        return {
            totalReplacements: this.substrate.getTotalReplacements(),
            strategyUsageCounts: this.substrate.getStrategyUsageCounts(),
        };
    }
    // ---------------------------------------------------------------------------
    // Git Rerere (Reuse Recorded Resolution) Conflict Cache
    // ---------------------------------------------------------------------------
    recordConflictResolution(preimage, resolvedSnippet) {
        return this.matcher.recordConflictResolution(preimage, resolvedSnippet);
    }
    replayConflictResolution(content) {
        return this.matcher.replayConflictResolution(content);
    }
    getRerereCacheEntries() {
        return this.matcher.getRerereCacheEntries();
    }
    clearRerereCache() {
        this.matcher.clearRerereCache();
    }
    // ---------------------------------------------------------------------------
    // AST-Tolerant Function Signature Refactoring
    // ---------------------------------------------------------------------------
    refactorFunctionSignature(content, options) {
        return this.matcher.refactorFunctionSignature(content, options);
    }
    // ---------------------------------------------------------------------------
    // Multi-Cursor Parallel Simultaneous Fuzzy Spans
    // ---------------------------------------------------------------------------
    applyParallelMultiCursorEdits(content, edits) {
        return this.matcher.applyParallelMultiCursorEdits(content, edits);
    }
    // ---------------------------------------------------------------------------
    // Hierarchical Line-Diff Histogram Engine
    // ---------------------------------------------------------------------------
    generateHistogramDiff(oldText, newText, filename = "file", options = {}) {
        return this.matcher.generateHistogramDiff(oldText, newText, filename, options);
    }
    applyHistogramPatch(content, patchText) {
        return this.matcher.applyHistogramPatch(content, patchText);
    }
    // ---------------------------------------------------------------------------
    // Structural Pattern & Hole Wildcard Matcher / Splicer (Pass 10)
    // ---------------------------------------------------------------------------
    structuralPatternMatchAndReplace(content, pattern, replacementTemplate, options) {
        return this.matcher.structuralPatternMatchAndReplace(content, pattern, replacementTemplate, options);
    }
    // ---------------------------------------------------------------------------
    // Hierarchical Tree-Diff & Semantic AST Node Swapper (Pass 10)
    // ---------------------------------------------------------------------------
    parseSemanticTree(content) {
        return this.matcher.parseSemanticTree(content);
    }
    generateSemanticTreeDiff(oldContent, newContent, options) {
        return this.matcher.generateSemanticTreeDiff(oldContent, newContent, options);
    }
    applySemanticTreeDiff(content, diff) {
        return this.matcher.applySemanticTreeDiff(content, diff);
    }
    // ---------------------------------------------------------------------------
    // Swarm Multi-Source Patch Synthesizer (Pass 10)
    // ---------------------------------------------------------------------------
    synthesizeMultiSourcePatch(inputs, baseFiles) {
        return this.matcher.synthesizeMultiSourcePatch(inputs, baseFiles);
    }
    // ---------------------------------------------------------------------------
    // Fuzzy Import Specifier & Barrel-Bypass Optimizer (Pass 10)
    // ---------------------------------------------------------------------------
    parseImportStatements(content) {
        return this.matcher.parseImportStatements(content);
    }
    optimizeAndHarmonizeImports(content, options) {
        return this.matcher.optimizeAndHarmonizeImports(content, options);
    }
    // ---------------------------------------------------------------------------
    // Pass 11: Chunk-Level Relocator, DocSync, Multi-Region Skeleton & Pruner
    // ---------------------------------------------------------------------------
    relocateCodeBlock(content, sourceBlock, targetAnchor, options) {
        return this.matcher.relocateCodeBlock(content, sourceBlock, targetAnchor, options);
    }
    synchronizeDocCommentsAndTypes(content, identifierName, options) {
        return this.matcher.synchronizeDocCommentsAndTypes(content, identifierName, options);
    }
    spliceMultiRegionSkeleton(content, skeletonText, options) {
        return this.matcher.spliceMultiRegionSkeleton(content, skeletonText, options);
    }
    pruneUnusedImportsAndSymbols(content, options) {
        return this.matcher.pruneUnusedImportsAndSymbols(content, options);
    }
    // ---------------------------------------------------------------------------
    // Pass 12: Codemod Pipeline, Structured Config Patch, Inliner/Extractor, Impact
    // ---------------------------------------------------------------------------
    executeCodemodPipeline(content, rules) {
        return this.matcher.executeCodemodPipeline(content, rules);
    }
    patchStructuredConfigBlock(content, keyPath, newValue, options) {
        return this.matcher.patchStructuredConfigBlock(content, keyPath, newValue, options);
    }
    inlineOrExtractFunctionBlock(content, options) {
        return this.matcher.inlineOrExtractFunctionBlock(content, options);
    }
    analyzeWorkspacePatchImpact(workspaceFiles, proposedPatches) {
        return this.matcher.analyzeWorkspacePatchImpact(workspaceFiles, proposedPatches);
    }
    // ---------------------------------------------------------------------------
    // Pass 13: Speculative Branching, Nullability Guards, Aliases & Inversion
    // ---------------------------------------------------------------------------
    explorePatchBranches(content, branches) {
        return this.matcher.explorePatchBranches(content, branches);
    }
    synthesizeNullabilityGuards(content, targetIdentifier, options) {
        return this.matcher.synthesizeNullabilityGuards(content, targetIdentifier, options);
    }
    resolveImportAliasesAndReexports(content, options) {
        return this.matcher.resolveImportAliasesAndReexports(content, options);
    }
    invertConditionalBranches(content, options) {
        return this.matcher.invertConditionalBranches(content, options);
    }
    clearHistory() {
        this.substrate.clearHistory();
    }
}
