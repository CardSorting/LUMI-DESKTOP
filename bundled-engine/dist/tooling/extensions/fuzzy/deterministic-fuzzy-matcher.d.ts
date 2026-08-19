/**
 * deterministic-fuzzy-matcher.ts
 *
 * Zero-GC, deterministic 12-strategy fuzzy line matcher, atomic multi-hunk patch engine,
 * SEARCH/REPLACE block parser & applicator, line-hint biased fuzzy matcher, multi-file patch engine,
 * ellipsis-wildcard block resolver, unified diff patch parser & applicator,
 * Unicode typography coordinate mapper & preservation engine, block-anchor resolver,
 * token-normalized code matcher, indentation preservation engine, escape-drift detector,
 * whitespace-visualizing mismatch diagnostician, and edit idempotency substrate (Phase 103 / ADR-057).
 */
import type { CandidateRankingResult, CodemodPipelineResult, CodemodRule, ConditionalInversionOptions, ConditionalInversionResult, ConflictMarkerChunk, ConflictResolutionResult, ConflictResolutionStrategy, ContextWindow, DocSyncOptions, DocSyncResult, EscapeDriftDetection, FunctionRefactorOptions, FunctionRefactorResult, FuzzyMatcherOptions, FuzzyMatchResult, FuzzyMatchSpan, FuzzyMultiMatchResult, FuzzyReplacementHunk, FuzzyStrategyName, HistogramDiffOptions, HistogramDiffResult, ImportAliasResolutionOptions, ImportAliasResolutionResult, ImportOptimizationOptions, ImportOptimizationResult, ImportStatementAnalysis, IndentationHarmonizationResult, IndentationStyle, InversePatchResult, LexicalToken, LspApplyResult, LspTextEdit, LspWorkspaceEdit, MismatchDiagnosis, MultiCursorEditSpan, MultiCursorParallelResult, MultiFileInversePatchResult, MultiFilePatchResult, MultiFileTransactionHunk, MultiFileTransactionResult, MultiRegionSkeletonOptions, MultiRegionSkeletonResult, MultiSourceHunkInput, MultiSourcePatchSynthesisResult, NGramSimilarityOptions, NGramSimilarityResult, NullabilityGuardOptions, NullabilityGuardResult, PatchBranchCandidate, PatchBranchExploreResult, PatchDriftOptions, PatchDriftResult, PatienceDiffOptions, PatienceDiffResult, PruneUnusedOptions, PruneUnusedResult, RecordedConflictEntry, RecordedConflictPreimage, RelocateCodeBlockOptions, RelocateCodeBlockResult, RerereReplayResult, ScopeBoundedMatchOptions, ScopeBoundedMatchResult, SearchReplaceBlock, SemanticConflictExplanation, SemanticTreeApplyResult, SemanticTreeDiffOptions, SemanticTreeDiffResult, SemanticTreeNode, SignatureRefactorOptions, SignatureRefactorResult, StructuralPatternMatchResult, StructuralPatternOptions, StructuredConfigPatchOptions, StructuredConfigPatchResult, SymbolRenameOptions, SyntaxBoundarySnapResult, SyntaxRepairResult, ThreeWayMergeOptions, ThreeWayMergeResult, TokenStreamMatchOptions, TokenStreamMatchResult, UnifiedPatchHunk, UnifiedPatchResult, WorkspaceFilePatch, WorkspacePatchImpactResult, WorkspaceSymbolRenameResult } from "../../../core/contracts/fuzzy-matcher.contracts.js";
export declare const DEFAULT_UNICODE_MAP: Record<string, string>;
export declare const ALL_STRATEGIES: readonly FuzzyStrategyName[];
export declare const IDENTICAL_STRINGS_ERROR = "No edit was applied because old_string and new_string are identical. Provide the existing text to replace in old_string and the changed replacement text in new_string.";
export declare class DeterministicFuzzyMatcher {
    private unicodeMap;
    private similarityThreshold;
    private enabledStrategies;
    private preserveIndentation;
    private normalizeLineEndings;
    private preserveUnicodeForUnchanged;
    private rerereCache;
    constructor(options?: FuzzyMatcherOptions);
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
    setCustomUnicodeMapping(char: string, replacement: string): void;
    getUnicodeMap(): Record<string, string>;
    normalizeUnicode(text: string): string;
    /**
     * Builds an array mapping each original character index to its offset in the normalized string.
     */
    buildOrigToNormMap(original: string): number[];
    /**
     * Maps match spans found in normalized space back to exact character index spans in original space.
     */
    mapPositionsNormToOrig(origToNorm: readonly number[], normMatches: readonly FuzzyMatchSpan[]): FuzzyMatchSpan[];
    private detectLineEnding;
    private applyLineEnding;
    isAlreadyApplied(content: string, oldString: string, newString: string): boolean;
    private extractBackslashRuns;
    detectEscapeDrift(content: string, matches: readonly FuzzyMatchSpan[], oldString: string, newString: string): EscapeDriftDetection;
    private leadingWhitespace;
    private firstMeaningfulLine;
    reindentReplacement(fileRegion: string, oldString: string, newString: string): string;
    maybeUnescapeNewString(newString: string, matchedRegions: string): string;
    preserveUnicodeInReplacement(fileRegion: string, oldString: string, newString: string): string;
    extractContextWindows(content: string, matches: readonly FuzzyMatchSpan[], contextLines?: number): ContextWindow[];
    formatMatchLocations(content: string, matches: readonly FuzzyMatchSpan[], cap?: number): string;
    visualizeWhitespace(line: string): string;
    private computeWordHighlights;
    diagnoseMismatch(oldString: string, content: string, contextLines?: number, maxResults?: number): MismatchDiagnosis;
    formatNoMatchHint(oldString: string, content: string): string;
    calculateSimilarity(a: string, b: string): number;
    levenshteinDistance(a: string, b: string): number;
    findMatchSpans(content: string, target: string): FuzzyMatchSpan[];
    generateUnifiedDiff(oldText: string, newText: string, filename?: string): string;
    parseUnifiedPatch(patch: string): UnifiedPatchHunk[];
    applyUnifiedPatch(content: string, patch: string): UnifiedPatchResult;
    parseSearchReplaceBlocks(blockText: string): SearchReplaceBlock[];
    applySearchReplaceBlocks(content: string, blockText: string, options?: {
        dryRun?: boolean;
    }): FuzzyMultiMatchResult;
    findAndReplaceAtLine(content: string, oldString: string, newString: string, lineHint: number, lineTolerance?: number, options?: {
        dryRun?: boolean;
    }): FuzzyMatchResult;
    parseMultiFileUnifiedPatch(multiFilePatch: string): Record<string, string>;
    applyMultiFileUnifiedPatch(fileContents: Record<string, string>, multiFilePatch: string): MultiFilePatchResult;
    parseConflictMarkers(content: string): ConflictMarkerChunk[];
    resolveConflictMarkers(content: string, strategy?: ConflictResolutionStrategy | ((chunk: ConflictMarkerChunk) => string)): ConflictResolutionResult;
    detectIndentationStyle(content: string): IndentationStyle;
    harmonizeIndentation(targetContent: string, snippet: string): IndentationHarmonizationResult;
    snapToSyntaxBoundaries(content: string, start: number, end: number): SyntaxBoundarySnapResult;
    applyMultiFileTransaction(fileContents: Record<string, string>, transactions: MultiFileTransactionHunk[], options?: {
        dryRun?: boolean;
    }): MultiFileTransactionResult;
    private strategyExact;
    private strategyLineTrimmed;
    private strategyWhitespaceNormalized;
    private strategyIndentationFlexible;
    private strategyEscapeNormalized;
    private strategyTrimmedBoundary;
    private strategyCommentTolerant;
    private strategyTokenNormalized;
    private strategyEllipsisWildcard;
    private strategyUnicodeNormalized;
    private strategyBlockAnchor;
    private strategyContextAware;
    findAndReplace(content: string, oldString: string, newString: string, replaceAll?: boolean, options?: {
        dryRun?: boolean;
    }): FuzzyMatchResult;
    findAndReplaceMulti(content: string, hunks: readonly FuzzyReplacementHunk[], options?: {
        dryRun?: boolean;
    }): FuzzyMultiMatchResult;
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
     * Generates a Patience Diff, which aligns unique common lines as semantic anchors
     * to avoid ambiguous closing-brace matching and produce clean function/block diffs.
     */
    generatePatienceDiff(oldText: string, newText: string, filename?: string, options?: PatienceDiffOptions): PatienceDiffResult;
    /**
     * Applies a patience diff patch to content.
     */
    applyPatiencePatch(content: string, patch: string): UnifiedPatchResult;
    /**
     * Tokenizes arbitrary source code into a stream of typed lexical tokens.
     */
    tokenizeCode(code: string): LexicalToken[];
    /**
     * Matches code across lexical token streams, allowing robust search and replacement
     * despite formatting changes (e.g. single-line vs multi-line destructuring, trailing commas).
     */
    findAndReplaceTokenStream(content: string, oldSnippet: string, newSnippet: string, options?: TokenStreamMatchOptions): TokenStreamMatchResult;
    /**
     * Analyzes 3-way merge conflict regions, identifying base ancestor snippets,
     * local changes, remote changes, and proposing high-confidence auto-resolutions.
     */
    explainMergeConflict(baseContent: string, oursContent: string, theirsContent: string): SemanticConflictExplanation;
    /**
     * Generates a reversible inverse diff that undoes changes from modifiedContent back to originalContent.
     */
    generateInversePatch(originalContent: string, modifiedContent: string, filename?: string): InversePatchResult;
    /**
     * Generates a multi-file inverse patch to cleanly revert modifications across an entire workspace.
     */
    generateMultiFileInversePatch(originalFiles: Record<string, string>, modifiedFiles: Record<string, string>): MultiFileInversePatchResult;
    /**
     * Scope-Bounded Fuzzy Splicer: Restricts fuzzy search and replace to a specific enclosing
     * function, class, interface, or block declaration.
     */
    findAndReplaceInScope(content: string, oldSnippet: string, newSnippet: string, options: ScopeBoundedMatchOptions): ScopeBoundedMatchResult;
    /**
     * N-Gram Token Cosine Similarity Matrix Search:
     * Fast vector similarity scoring across candidate code windows for large files.
     */
    searchByNGramCosineSimilarity(content: string, searchSnippet: string, options?: NGramSimilarityOptions): NGramSimilarityResult;
    /**
     * Multi-File Fuzzy Symbol Refactoring:
     * Coordinated whole-word identifier renaming across workspaces with comment/string filters.
     */
    renameSymbolWorkspace(files: Record<string, string>, oldSymbol: string, newSymbol: string, options?: SymbolRenameOptions): WorkspaceSymbolRenameResult;
    /**
     * Adaptive Patch Drift Compensation:
     * Applies unified diff hunks with dynamic offset drift search and fuzzy similarity tolerance.
     */
    applyUnifiedPatchWithDrift(content: string, patchText: string, options?: PatchDriftOptions): PatchDriftResult;
    /**
     * Computes a deterministic canonical fingerprint for a conflict pre-image.
     */
    computeConflictFingerprint(preimage: RecordedConflictPreimage): string;
    /**
     * Records a manual or verified merge conflict resolution into the in-memory Rerere cache.
     */
    recordConflictResolution(preimage: RecordedConflictPreimage, resolvedSnippet: string): RecordedConflictEntry;
    replayConflictResolution(content: string): RerereReplayResult;
    getRerereCacheEntries(): readonly RecordedConflictEntry[];
    clearRerereCache(): void;
    /**
     * Refactors function signatures (parameter reordering, options-object conversions)
     * and updates call-sites across the file content.
     */
    refactorFunctionSignature(content: string, options: SignatureRefactorOptions): SignatureRefactorResult;
    /**
     * Executes atomic simultaneous replacements across multiple non-contiguous cursor loci,
     * validating non-overlapping invariant before modifying content.
     */
    applyParallelMultiCursorEdits(content: string, edits: readonly MultiCursorEditSpan[]): MultiCursorParallelResult;
    /**
     * Git-style --histogram diff algorithm: Isolates low-frequency anchor lines across files
     * to eliminate pathological Myers diff behavior on repetitive code blocks.
     */
    generateHistogramDiff(oldText: string, newText: string, filename?: string, options?: HistogramDiffOptions): HistogramDiffResult;
    /**
     * Applies a histogram unified patch directly to content.
     */
    applyHistogramPatch(content: string, patchText: string): UnifiedPatchResult;
    /**
     * Matches code structures using named syntactic holes (e.g. :[name], :[body], ...)
     * and expands them into replacement templates while preserving balanced syntax.
     */
    structuralPatternMatchAndReplace(content: string, pattern: string, replacementTemplate: string, options?: StructuralPatternOptions): StructuralPatternMatchResult;
    /**
     * Parses top-level AST declarations into a structured semantic node tree.
     */
    parseSemanticTree(content: string): readonly SemanticTreeNode[];
    private extractBalancedCodeBlock;
    private extractBalancedCodeBlockWithSpan;
    private findFirstMatchSpan;
    /**
     * Generates a semantic tree diff comparing top-level declarations between two code contents.
     */
    generateSemanticTreeDiff(oldContent: string, newContent: string, options?: SemanticTreeDiffOptions): SemanticTreeDiffResult;
    /**
     * Applies semantic tree diff operations directly to content.
     */
    applySemanticTreeDiff(content: string, diff: SemanticTreeDiffResult): SemanticTreeApplyResult;
    /**
     * Synthesizes and coordinates patches from multiple autonomous swarm subagents,
     * detecting inter-hunk collisions and generating topologically ordered patches.
     */
    synthesizeMultiSourcePatch(inputs: readonly MultiSourceHunkInput[], baseFiles: Record<string, string>): MultiSourcePatchSynthesisResult;
    /**
     * Parses import statements in file preamble into structured analysis representations.
     */
    parseImportStatements(content: string): readonly ImportStatementAnalysis[];
    /**
     * Optimizes, de-duplicates, harmonizes, and reorders imports, with optional barrel bypass mapping.
     */
    optimizeAndHarmonizeImports(content: string, options?: ImportOptimizationOptions): ImportOptimizationResult;
    /**
     * Fuzzy relocates a code block across distant regions of a file, with optional internal mutations,
     * blank-line compaction at source, and relative indentation harmonization at target anchor.
     */
    relocateCodeBlock(content: string, sourceBlock: string, targetAnchor: string, options?: RelocateCodeBlockOptions): RelocateCodeBlockResult;
    /**
     * Synchronizes JSDoc/TSDoc comments with evolving function, method, or class signatures.
     * Aligns @param tags with current AST parameters, updates return types, and preserves existing descriptions.
     */
    synchronizeDocCommentsAndTypes(content: string, identifierName: string, options?: DocSyncOptions): DocSyncResult;
    /**
     * Parses multi-region skeletons containing multiple ellipsis omissions across distant file loci
     * and splices each modified region into its structural context in descending offset order.
     */
    spliceMultiRegionSkeleton(content: string, skeletonText: string, options?: MultiRegionSkeletonOptions): MultiRegionSkeletonResult;
    /**
     * Scans source code content, cross-references all imported specifiers against usage occurrences
     * in the file body, and prunes unused specifiers and empty import statements.
     */
    pruneUnusedImportsAndSymbols(content: string, options?: PruneUnusedOptions): PruneUnusedResult;
    /**
     * Executes an ordered pipeline of typed codemod transformation rules transactionally.
     */
    executeCodemodPipeline(content: string, rules: readonly CodemodRule[]): CodemodPipelineResult;
    /**
     * Safely patches nested keys and values inside JSON, JSONC, and YAML files.
     */
    patchStructuredConfigBlock(content: string, keyPath: readonly string[], newValue: unknown, options?: StructuredConfigPatchOptions): StructuredConfigPatchResult;
    /**
     * Refactors code by extracting code blocks into helper functions or inlining functions into call sites.
     */
    inlineOrExtractFunctionBlock(content: string, options: FunctionRefactorOptions): FunctionRefactorResult;
    /**
     * Constructs an in-memory symbolic export/import dependency graph across workspace files
     * and identifies downstream consumers and breaking changes for proposed patches.
     */
    analyzeWorkspacePatchImpact(workspaceFiles: Record<string, string>, proposedPatches: readonly WorkspaceFilePatch[]): WorkspacePatchImpactResult;
    /**
     * Evaluates multiple candidate patches concurrently against isolated virtual baseline frames,
     * scoring syntax validity, minimal line delta, and impact safety, identifying the winning branch.
     */
    explorePatchBranches(content: string, branches: readonly PatchBranchCandidate[]): PatchBranchExploreResult;
    /**
     * Refactors unsafe member accesses into optional chaining (?.), nullish coalescing (??),
     * or synthesizes defensive early-return guard clauses.
     */
    synthesizeNullabilityGuards(content: string, targetIdentifier: string, options?: NullabilityGuardOptions): NullabilityGuardResult;
    /**
     * Resolves, simplifies, and harmonizes aliased imports and re-exports across module boundaries.
     */
    resolveImportAliasesAndReexports(content: string, options?: ImportAliasResolutionOptions): ImportAliasResolutionResult;
    /**
     * Inverts nested if-else statements into flat early-return guard clauses, reducing nesting complexity.
     */
    invertConditionalBranches(content: string, _options?: ConditionalInversionOptions): ConditionalInversionResult;
}
