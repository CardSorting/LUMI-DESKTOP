/**
 * fuzzy-matcher-supervisor.ts
 *
 * Master fuzzy matcher supervisor coordinating 9-strategy search and replace,
 * edit idempotency checks, indentation adaptation, Unicode normalization, and execution analytics (Phase 103 / ADR-057).
 */
import type { CandidateRankingResult, CodemodPipelineResult, CodemodRule, ConditionalInversionOptions, ConditionalInversionResult, ConflictMarkerChunk, ConflictResolutionResult, ConflictResolutionStrategy, DocSyncOptions, DocSyncResult, FunctionRefactorOptions, FunctionRefactorResult, FuzzyExecutionRecord, FuzzyMatchResult, FuzzyMultiMatchResult, FuzzyReplacementHunk, FuzzyStrategyName, HistogramDiffOptions, HistogramDiffResult, ImportAliasResolutionOptions, ImportAliasResolutionResult, ImportOptimizationOptions, ImportOptimizationResult, ImportStatementAnalysis, IndentationHarmonizationResult, IndentationStyle, InversePatchResult, LspApplyResult, LspTextEdit, LspWorkspaceEdit, MultiCursorEditSpan, MultiCursorParallelResult, MultiFileInversePatchResult, MultiFilePatchResult, MultiFileTransactionHunk, MultiFileTransactionResult, MultiRegionSkeletonOptions, MultiRegionSkeletonResult, MultiSourceHunkInput, MultiSourcePatchSynthesisResult, NGramSimilarityOptions, NGramSimilarityResult, NullabilityGuardOptions, NullabilityGuardResult, PatchBranchCandidate, PatchBranchExploreResult, PatchDriftOptions, PatchDriftResult, PatienceDiffOptions, PatienceDiffResult, PruneUnusedOptions, PruneUnusedResult, RecordedConflictEntry, RecordedConflictPreimage, RelocateCodeBlockOptions, RelocateCodeBlockResult, RerereReplayResult, ScopeBoundedMatchOptions, ScopeBoundedMatchResult, SemanticConflictExplanation, SemanticTreeApplyResult, SemanticTreeDiffOptions, SemanticTreeDiffResult, SemanticTreeNode, SignatureRefactorOptions, SignatureRefactorResult, StructuralPatternMatchResult, StructuralPatternOptions, StructuredConfigPatchOptions, StructuredConfigPatchResult, SymbolRenameOptions, SyntaxBoundarySnapResult, SyntaxRepairResult, ThreeWayMergeOptions, ThreeWayMergeResult, TokenStreamMatchOptions, TokenStreamMatchResult, UnifiedPatchResult, WorkspaceFilePatch, WorkspacePatchImpactResult, WorkspaceSymbolRenameResult } from "../../../core/contracts/fuzzy-matcher.contracts.js";
import { DeterministicFuzzyMatcher } from "../../../tooling/extensions/fuzzy/deterministic-fuzzy-matcher.js";
import { BroccoliFuzzySubstrate } from "../../../sessions/extensions/fuzzy/broccoli-fuzzy-substrate.js";
export declare class FuzzyMatcherSupervisor {
    private matcher;
    private substrate;
    private executionCounter;
    constructor(matcher: DeterministicFuzzyMatcher, substrate: BroccoliFuzzySubstrate);
    /**
     * Executes a fuzzy search and replace operation across the 9-strategy cascade.
     */
    findAndReplace(content: string, oldString: string, newString: string, replaceAll?: boolean, options?: {
        dryRun?: boolean;
    }): FuzzyMatchResult;
    /**
     * Performs a dry-run search and replace without modifying content, generating diff and context windows.
     */
    dryRun(content: string, oldString: string, newString: string, replaceAll?: boolean): FuzzyMatchResult;
    /**
     * Executes an atomic multi-hunk search and replace operation across the 10-strategy cascade.
     */
    findAndReplaceMulti(content: string, hunks: readonly FuzzyReplacementHunk[], options?: {
        dryRun?: boolean;
    }): FuzzyMultiMatchResult;
    /**
     * Generates a standard unified diff between original content and new content.
     */
    generateUnifiedDiff(oldText: string, newText: string, filename?: string): string;
    /**
     * Applies a standard unified diff patch directly to content.
     */
    applyUnifiedPatch(content: string, patch: string): UnifiedPatchResult;
    /**
     * Applies standard SEARCH/REPLACE blocks (Aider / LLM convention) to content.
     */
    applySearchReplaceBlocks(content: string, blockText: string, options?: {
        dryRun?: boolean;
    }): FuzzyMultiMatchResult;
    /**
     * Finds and replaces text centered near an expected line number hint.
     */
    findAndReplaceAtLine(content: string, oldString: string, newString: string, lineHint: number, lineTolerance?: number, options?: {
        dryRun?: boolean;
    }): FuzzyMatchResult;
    /**
     * Applies a unified diff patch spanning multiple files in memory.
     */
    applyMultiFileUnifiedPatch(fileContents: Record<string, string>, multiFilePatch: string): MultiFilePatchResult;
    /**
     * Parses git conflict markers from content into structured records.
     */
    parseConflictMarkers(content: string): ConflictMarkerChunk[];
    /**
     * Resolves git conflict markers deterministically using specified strategy or custom resolver.
     */
    resolveConflictMarkers(content: string, strategy?: ConflictResolutionStrategy | ((chunk: ConflictMarkerChunk) => string)): ConflictResolutionResult;
    /**
     * Detects the dominant indentation style (spaces vs tabs, size, confidence) of content.
     */
    detectIndentationStyle(content: string): IndentationStyle;
    /**
     * Harmonizes snippet indentation to proportionally match target document's prevailing style.
     */
    harmonizeIndentation(targetContent: string, snippet: string): IndentationHarmonizationResult;
    /**
     * Snaps character start/end coordinates to the nearest balanced syntax and word boundaries.
     */
    snapToSyntaxBoundaries(content: string, start: number, end: number): SyntaxBoundarySnapResult;
    /**
     * Executes an atomic multi-file transaction across memory file maps with complete rollback on any error.
     */
    applyMultiFileTransaction(fileContents: Record<string, string>, transactions: MultiFileTransactionHunk[], options?: {
        dryRun?: boolean;
    }): MultiFileTransactionResult;
    /**
     * Performs a 3-way merge between baseContent, oursContent, and theirsContent.
     */
    threeWayMerge(baseContent: string, oursContent: string, theirsContent: string, options?: ThreeWayMergeOptions): ThreeWayMergeResult;
    /**
     * Applies an array of LSP-compliant 0-indexed TextEdit objects to content.
     */
    applyLspTextEdits(content: string, edits: readonly LspTextEdit[]): LspApplyResult;
    /**
     * Converts fuzzy replacement hunks into standard 0-indexed LSP TextEdit objects.
     */
    fuzzyHunksToLspEdits(content: string, hunks: readonly FuzzyReplacementHunk[]): LspTextEdit[];
    /**
     * Applies an LSP WorkspaceEdit across multiple files in memory with atomic rollback.
     */
    applyLspWorkspaceEdit(fileContents: Record<string, string>, workspaceEdit: LspWorkspaceEdit, options?: {
        dryRun?: boolean;
    }): MultiFileTransactionResult;
    /**
     * Validates structural syntax of a code snippet and auto-repairs unbalanced brackets or unclosed strings.
     */
    validateAndRepairCodeBlock(codeSnippet: string): SyntaxRepairResult;
    /**
     * Computes semantic Jaccard and Levenshtein similarity to rank candidate match spans for a search snippet.
     */
    rankCandidateMatches(content: string, searchSnippet: string, limit?: number): CandidateRankingResult;
    /**
     * Generates a Patience Diff, aligning unique common lines as semantic anchors.
     */
    generatePatienceDiff(oldText: string, newText: string, filename?: string, options?: PatienceDiffOptions): PatienceDiffResult;
    /**
     * Applies a patience diff patch to content.
     */
    applyPatiencePatch(content: string, patch: string): UnifiedPatchResult;
    /**
     * Matches and replaces code across lexical token streams, ignoring whitespace and formatting variations.
     */
    findAndReplaceTokenStream(content: string, oldSnippet: string, newSnippet: string, options?: TokenStreamMatchOptions): TokenStreamMatchResult;
    /**
     * Explains 3-way merge conflicts with structural category analysis and confidence-rated auto-resolutions.
     */
    explainMergeConflict(baseContent: string, oursContent: string, theirsContent: string): SemanticConflictExplanation;
    /**
     * Generates a reversible inverse diff that cleanly undoes mutations back to original content.
     */
    generateInversePatch(originalContent: string, modifiedContent: string, filename?: string): InversePatchResult;
    /**
     * Generates a multi-file inverse patch to cleanly revert modifications across an entire workspace.
     */
    generateMultiFileInversePatch(originalFiles: Record<string, string>, modifiedFiles: Record<string, string>): MultiFileInversePatchResult;
    /**
     * Restricts fuzzy search and replacement strictly to an enclosing function, class, or block.
     */
    findAndReplaceInScope(content: string, oldSnippet: string, newSnippet: string, options: ScopeBoundedMatchOptions): ScopeBoundedMatchResult;
    /**
     * Fast vector similarity scoring across candidate code windows for large files using N-grams.
     */
    searchByNGramCosineSimilarity(content: string, searchSnippet: string, options?: NGramSimilarityOptions): NGramSimilarityResult;
    /**
     * Coordinated whole-word identifier renaming across workspaces with comment/string filters.
     */
    renameSymbolWorkspace(files: Record<string, string>, oldSymbol: string, newSymbol: string, options?: SymbolRenameOptions): WorkspaceSymbolRenameResult;
    /**
     * Applies unified diff hunks with dynamic offset drift search and fuzzy similarity tolerance.
     */
    applyUnifiedPatchWithDrift(content: string, patchText: string, options?: PatchDriftOptions): PatchDriftResult;
    /**
     * Verifies if the requested edit has already landed in the content.
     */
    checkIdempotency(content: string, oldString: string, newString: string): boolean;
    setCustomUnicodeMapping(char: string, replacement: string): void;
    getUnicodeMap(): Record<string, string>;
    setSimilarityThreshold(threshold: number): void;
    getSimilarityThreshold(): number;
    enableStrategy(name: FuzzyStrategyName): void;
    disableStrategy(name: FuzzyStrategyName): void;
    setEnabledStrategies(strategies: readonly FuzzyStrategyName[]): void;
    getEnabledStrategies(): readonly FuzzyStrategyName[];
    setPreserveIndentation(enabled: boolean): void;
    getPreserveIndentation(): boolean;
    setNormalizeLineEndings(enabled: boolean): void;
    getNormalizeLineEndings(): boolean;
    setPreserveUnicodeForUnchanged(enabled: boolean): void;
    getPreserveUnicodeForUnchanged(): boolean;
    /**
     * Diagnoses why old_string failed to match content, finding similar lines and detecting whitespace issues.
     */
    diagnoseMismatch(oldString: string, content: string): ReturnType<DeterministicFuzzyMatcher["diagnoseMismatch"]>;
    /**
     * Generates a "Did you mean..." hint string for no-match situations.
     */
    formatNoMatchHint(oldString: string, content: string): string;
    getExecutionHistory(): readonly FuzzyExecutionRecord[];
    getStrategyAnalytics(): {
        totalReplacements: number;
        strategyUsageCounts: Record<string, number>;
    };
    recordConflictResolution(preimage: RecordedConflictPreimage, resolvedSnippet: string): RecordedConflictEntry;
    replayConflictResolution(content: string): RerereReplayResult;
    getRerereCacheEntries(): readonly RecordedConflictEntry[];
    clearRerereCache(): void;
    refactorFunctionSignature(content: string, options: SignatureRefactorOptions): SignatureRefactorResult;
    applyParallelMultiCursorEdits(content: string, edits: readonly MultiCursorEditSpan[]): MultiCursorParallelResult;
    generateHistogramDiff(oldText: string, newText: string, filename?: string, options?: HistogramDiffOptions): HistogramDiffResult;
    applyHistogramPatch(content: string, patchText: string): UnifiedPatchResult;
    structuralPatternMatchAndReplace(content: string, pattern: string, replacementTemplate: string, options?: StructuralPatternOptions): StructuralPatternMatchResult;
    parseSemanticTree(content: string): readonly SemanticTreeNode[];
    generateSemanticTreeDiff(oldContent: string, newContent: string, options?: SemanticTreeDiffOptions): SemanticTreeDiffResult;
    applySemanticTreeDiff(content: string, diff: SemanticTreeDiffResult): SemanticTreeApplyResult;
    synthesizeMultiSourcePatch(inputs: readonly MultiSourceHunkInput[], baseFiles: Record<string, string>): MultiSourcePatchSynthesisResult;
    parseImportStatements(content: string): readonly ImportStatementAnalysis[];
    optimizeAndHarmonizeImports(content: string, options?: ImportOptimizationOptions): ImportOptimizationResult;
    relocateCodeBlock(content: string, sourceBlock: string, targetAnchor: string, options?: RelocateCodeBlockOptions): RelocateCodeBlockResult;
    synchronizeDocCommentsAndTypes(content: string, identifierName: string, options?: DocSyncOptions): DocSyncResult;
    spliceMultiRegionSkeleton(content: string, skeletonText: string, options?: MultiRegionSkeletonOptions): MultiRegionSkeletonResult;
    pruneUnusedImportsAndSymbols(content: string, options?: PruneUnusedOptions): PruneUnusedResult;
    executeCodemodPipeline(content: string, rules: readonly CodemodRule[]): CodemodPipelineResult;
    patchStructuredConfigBlock(content: string, keyPath: readonly string[], newValue: unknown, options?: StructuredConfigPatchOptions): StructuredConfigPatchResult;
    inlineOrExtractFunctionBlock(content: string, options: FunctionRefactorOptions): FunctionRefactorResult;
    analyzeWorkspacePatchImpact(workspaceFiles: Record<string, string>, proposedPatches: readonly WorkspaceFilePatch[]): WorkspacePatchImpactResult;
    explorePatchBranches(content: string, branches: readonly PatchBranchCandidate[]): PatchBranchExploreResult;
    synthesizeNullabilityGuards(content: string, targetIdentifier: string, options?: NullabilityGuardOptions): NullabilityGuardResult;
    resolveImportAliasesAndReexports(content: string, options?: ImportAliasResolutionOptions): ImportAliasResolutionResult;
    invertConditionalBranches(content: string, options?: ConditionalInversionOptions): ConditionalInversionResult;
    clearHistory(): void;
}
