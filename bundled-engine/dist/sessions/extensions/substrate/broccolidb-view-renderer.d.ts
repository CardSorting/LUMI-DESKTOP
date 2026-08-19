/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-view-renderer.ts
 *
 * Human-Centric Visual Views & Spreadsheet/Kanban Renderer (Phase 73 / ADR-122).
 *
 * Renders structured BroccoliDbTable records into beautiful CLI Spreadsheet tables,
 * responsive side-by-side & stacked Kanban swimlane layouts, and side-by-side Table Diffs for non-technical users
 * and LLM model inspection.
 */
import type { KanbanViewOptions, SpreadsheetViewOptions, TableDiffViewResult } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliViewRenderer {
    /**
     * Renders records into a rich CLI spreadsheet grid table.
     */
    static renderSpreadsheet<T extends object = Record<string, unknown>>(tableName: string, records: readonly T[], options?: SpreadsheetViewOptions): string;
    /**
     * Renders records into a responsive multi-column or stacked Kanban board swimlane.
     */
    static renderKanban<T extends object = Record<string, unknown>>(tableName: string, records: readonly T[], options: KanbanViewOptions): string;
    /**
     * Generates a side-by-side Table Diff between two snapshots.
     */
    static renderDiff<T extends object = Record<string, unknown>>(tableName: string, currentSnapshot: Map<string, T>, otherSnapshot: Map<string, T>): TableDiffViewResult;
    /**
     * Renders a clean visual ASCII / Unicode DAG dependency graph of tasks.
     */
    static renderDependencyGraph<T extends {
        id: string;
        title: string;
        column?: string;
        priority?: string;
        blockedBy?: readonly string[];
    }>(tableName: string, tasks: readonly T[]): string;
    /**
     * Renders a responsive terminal ANSI CLI dashboard for a Goal session.
     */
    static renderGoalDashboard(goal: {
        sessionId: string;
        goal: string;
        status: string;
        progressPercent: number;
        turnsUsed: number;
        maxTurns: number;
        category?: string;
        healthStatus?: string;
        tags?: readonly string[];
        targetDeadlineMs?: number;
        milestones?: readonly {
            id: string;
            title: string;
            status: string;
            progressPercent: number;
            tags?: readonly string[];
        }[];
        gates?: readonly {
            name?: string;
            command: string;
            lastExitCode?: number;
            policy?: string;
        }[];
    }): string;
    /**
     * Renders an ASCII / Unicode DAG dependency tree of goal milestones.
     */
    static renderGoalMilestoneGraph(goal: {
        sessionId: string;
        goal: string;
        milestones: readonly {
            id: string;
            title: string;
            status: string;
            dependsOn?: readonly string[];
            blockers?: readonly string[];
        }[];
    }): string;
    /**
     * Renders a human-readable ANSI CLI dashboard for a scheduled Cron job.
     */
    static renderCronDashboard(job: {
        id: string;
        name: string;
        description?: string;
        category?: string;
        scheduleType: string;
        scheduleExpression?: string;
        intervalMs?: number;
        status: string;
        totalRuns: number;
        nextRunTimestampMs?: number;
        lastRunOutcome?: {
            success: boolean;
            durationMs: number;
            summary: string;
        };
    }): string;
    /**
     * Renders an ASCII timeline schedule chart of registered cron jobs.
     */
    static renderCronScheduleTimeline(jobs: readonly {
        id: string;
        name: string;
        status: string;
        scheduleType: string;
        nextRunTimestampMs?: number;
    }[]): string;
    /**
     * Renders a human-readable ANSI CLI dashboard for an autonomous swarm task.
     */
    static renderSwarmDashboard(task: {
        id: string;
        goal: string;
        depth: number;
        parentTaskId?: string;
        status: string;
        budget: {
            remainingTokens: number;
            remainingIterations: number;
        };
        worktree?: {
            branchName: string;
            worktreePath: string;
        };
    }): string;
    /**
     * Renders a visual Unicode DAG tree for a hierarchy of swarm subagent tasks.
     */
    static renderSwarmDagGraph(tasks: readonly {
        id: string;
        goal: string;
        depth: number;
        parentTaskId?: string;
        status: string;
    }[]): string;
    /**
     * Renders a human-readable ANSI CLI dashboard for an evolutionary skill node.
     */
    static renderSkillDashboard(node: {
        id: string;
        name: string;
        category: string;
        tier: string;
        masteryScore: number;
        fitnessScore: number;
        useCount: number;
        lifecycleState: string;
        pinned: boolean;
    }): string;
    /**
     * Renders a visual Unicode DAG tree for an Evolutionary Skill Tree DAG.
     */
    static renderSkillTreeDag(dag: {
        nodes: ReadonlyMap<string, {
            id: string;
            name: string;
            tier: string;
            masteryScore: number;
        }>;
        dependentsEdges: ReadonlyMap<string, readonly string[]>;
        prerequisiteEdges: ReadonlyMap<string, readonly string[]>;
        unlockedNodeIds: ReadonlySet<string>;
    }): string;
    /**
     * Renders a human-readable ANSI CLI dashboard for a SOUL persona manifest.
     */
    static renderSoulDashboard(manifest: {
        id: string;
        name: string;
        archetype: string;
        version: string;
        integrityHash: string;
        traits: readonly {
            name: string;
            weight: number;
            category: string;
        }[];
        axioms: readonly {
            statement: string;
            priority: number;
        }[];
    }): string;
    /**
     * Renders an ANSI CLI trait matrix with weight meters.
     */
    static renderTraitMatrix(traits: readonly {
        id: string;
        name: string;
        weight: number;
        category: string;
        minWeight: number;
        maxWeight: number;
    }[]): string;
    /**
     * Renders an ANSI CLI summary card for email inbox triage status.
     */
    static renderEmailDashboard(report: {
        totalProcessed: number;
        urgentCount: number;
        replyNeededCount: number;
        actionNeededCount: number;
        waitingCount: number;
        threatsNeutralizedCount: number;
    }): string;
    /**
     * Renders an ANSI CLI email thread conversation view.
     */
    static renderEmailThread(thread: readonly {
        id: string;
        from: {
            email: string;
            name?: string;
        };
        subject: string;
        snippet: string;
        date: number;
        disposition: string;
    }[]): string;
    /**
     * Renders an ANSI CLI summary card for Deadline & Execution Leases status.
     */
    static renderDeadlineDashboard(metrics: {
        totalExecutions: number;
        timeoutsEncountered: number;
        estopEngagements: number;
        estopRejections: number;
        activeLeases: number;
    }): string;
    /**
     * Renders an ANSI CLI ESTOP Emergency Stop status card.
     */
    static renderEstopStatus(state: {
        engaged: boolean;
        reason?: string;
        engagedBy?: string;
        engagedAt?: number;
    }): string;
    /**
     * Renders an ANSI CLI summary card for Persistent Knowledge Graph & Memory metrics.
     */
    static renderMemoryDashboard(metrics: {
        totalNodes: number;
        totalEdges: number;
        totalRecalls: number;
        totalRemembered: number;
        activeNodes: number;
        avgConfidence: number;
    }): string;
    /**
     * Renders an ANSI CLI visual knowledge graph topology.
     */
    static renderKnowledgeGraph(nodes: readonly {
        id: string;
        label: string;
        type: string;
        confidence: number;
    }[], edges: readonly {
        source: string;
        target: string;
        relation: string;
    }[]): string;
    /**
     * Renders an ANSI CLI summary card for Cost Governance & Token Accounting metrics.
     */
    static renderCostDashboard(metrics: {
        totalTokens: number;
        totalPromptTokens: number;
        totalCompletionTokens: number;
        totalCachedPromptTokens: number;
        formattedTotalCostLabel: string;
        totalTurns: number;
        hardCapBreached: boolean;
        burnRatePerTurnUsd: number;
    }): string;
    /**
     * Renders an ANSI CLI model pricing catalog table.
     */
    static renderPricingCatalog(tiers: readonly {
        modelId: string;
        provider: string;
        promptCostPerMillion: number;
        completionCostPerMillion: number;
    }[]): string;
    /**
     * Renders an ANSI CLI summary card for Checkpoint Kernel & Merkle Commit metrics.
     */
    static renderCheckpointDashboard(metrics: {
        totalCheckpoints: number;
        totalBlobs: number;
        totalBytes: number;
        deduplicationRatio: number;
        currentHeadId?: string;
    }): string;
    /**
     * Renders an ANSI CLI visual DAG representation of checkpoint commit history.
     */
    static renderCommitTree(checkpoints: readonly {
        id: string;
        frameIndex: number;
        message: string;
        stats: {
            fileCount: number;
            byteCount: number;
        };
    }[]): string;
    /**
     * Renders an interactive ASCII commit DAG graph showing branch forks and merge points.
     */
    static renderAsciiCommitGraph(checkpoints: readonly {
        id: string;
        parentId?: string;
        message: string;
        frameIndex: number;
        branchName?: string;
    }[], branches?: readonly {
        name: string;
        commitId: string;
    }[]): string;
    /**
     * Renders git status-style working tree and virtual staging area status.
     */
    static renderWorkingTreeStatus(status: {
        staged: readonly string[];
        unstaged: readonly string[];
        untracked: readonly string[];
        deleted: readonly string[];
        clean: boolean;
    }): string;
    /**
     * Renders a git blame-style line-by-line file history report.
     */
    static renderBlameView(report: {
        path: string;
        commitId: string;
        totalLines: number;
        lines: readonly {
            lineNumber: number;
            content: string;
            commitId: string;
            frameIndex: number;
            timestamp: number;
            message: string;
        }[];
    }): string;
    /**
     * Renders an interactive bisect binary search progress status box.
     */
    static renderBisectStatus(state: {
        goodCommitId: string;
        badCommitId: string;
        currentCandidateId?: string;
        remainingCandidates: readonly string[];
        isResolved: boolean;
        culpritCommitId?: string;
        stepCount: number;
    }): string;
    /**
     * Renders an interactive repository Operation Log (OpLog) timeline.
     */
    static renderOpLogView(entries: readonly {
        opId: string;
        opType: string;
        description: string;
        timestamp: number;
    }[]): string;
    /**
     * Renders an asynchronous conflict manifest report.
     */
    static renderConflictReport(conflicts: readonly {
        path: string;
        oursHash: string;
        theirsHash: string;
        conflictType: string;
    }[]): string;
    /**
     * Renders the Clarify & Intent Disambiguation ANSI Dashboard.
     */
    static renderClarifyDashboard(metrics: {
        totalInquiries: number;
        pendingInquiries: number;
        resolvedInquiries: number;
        autoResolvedInquiries: number;
        timedOutInquiries: number;
        blockerInquiries: number;
        decisionTreeCount: number;
        avgResolutionLatencyMs: number;
        resolutionSuccessRate: number;
    }): string;
    /**
     * Renders an interactive question inquiry card.
     */
    static renderClarifyInquiryCard(inquiry: {
        id: string;
        question: string;
        category: string;
        priority: string;
        mode: string;
        choices: readonly {
            id: string;
            label: string;
            isRecommended?: boolean;
        }[];
    }): string;
    /**
     * Renders an ASCII decision tree structure.
     */
    static renderClarifyDecisionTree(tree: {
        treeId: string;
        title: string;
        activePath: readonly string[];
        isComplete: boolean;
    }): string;
    /**
     * Renders the SWE Benchmark & Batch Evaluation ANSI Dashboard.
     */
    static renderBatchDashboard(metrics: {
        totalRuns: number;
        totalTasks: number;
        completedTasks: number;
        failedTasks: number;
        overallPassRate: number;
        meanScore: number;
        avgTaskDurationMs: number;
        p95DurationMs: number;
    }): string;
    /**
     * Renders an interactive batch task execution card.
     */
    static renderBatchTaskCard(task: {
        id: string;
        benchmarkType: string;
        priority: string;
        prompt: string;
        expectedCriteria?: readonly string[];
    }, result?: {
        status: string;
        score: number;
        passed: boolean;
        durationMs: number;
    }): string;
    /**
     * Renders the Turn Retry State Machine ANSI Dashboard.
     */
    static renderTurnRetryDashboard(metrics: {
        totalStates: number;
        activeStates: number;
        recoveredCount: number;
        exhaustedCount: number;
        recoverySuccessRate: number;
        totalGuardsTriggered: number;
        totalSignalsEmitted: number;
    }): string;
    /**
     * Renders an interactive turn retry state card.
     */
    static renderTurnRetryCard(state: {
        stateId: string;
        turnIndex: number;
        attemptIndex: number;
        status: string;
        errorCategory?: string;
        guards: any;
        restartSignals: any;
    }): string;
    /**
     * Renders the Code Execution Sandbox ANSI Dashboard.
     */
    static renderExecutionDashboard(metrics: {
        totalExecutions: number;
        successCount: number;
        failureCount: number;
        timedOutCount: number;
        securityBlockedCount: number;
        totalToolCalls: number;
        overallSuccessRate: number;
        avgExecutionTimeMs: number;
        p95ExecutionTimeMs: number;
    }): string;
    /**
     * Renders an interactive code execution trace card.
     */
    static renderExecutionCard(record: {
        id: string;
        language: string;
        code: string;
        result: {
            status: string;
            success: boolean;
            executionTimeMs: number;
            toolCallsExecuted: number;
            output: string;
        };
    }): string;
    /**
     * Renders the Virtual Display & Computer Use ANSI Dashboard.
     */
    static renderComputerUseDashboard(metrics: {
        totalActions: number;
        successfulActions: number;
        failedActions: number;
        overallSuccessRate: number;
        avgActionLatencyMs: number;
        p95ActionLatencyMs: number;
        displayResolution: string;
    }): string;
    /**
     * Renders an interactive computer action frame card.
     */
    static renderComputerUseCard(action: {
        actionId?: string;
        action: string;
        success: boolean;
        durationMs: number;
        frame: {
            frameIndex: number;
            cursor: {
                x: number;
                y: number;
                pressed: boolean;
            };
            activeWindowId?: string;
            elements: readonly {
                id: number;
                label: string;
                role: string;
            }[];
        };
    }): string;
    /**
     * Renders the Context Compression & Compactor ANSI Dashboard.
     */
    static renderCompressionDashboard(metrics: {
        totalSummaries: number;
        totalCompactedTurns: number;
        totalTokensSaved: number;
        overallSavingsPercentage: number;
        avgOriginalTokens: number;
        avgCompressedTokens: number;
        p95TokensSaved: number;
    }): string;
    /**
     * Renders an interactive compressed turn summary card.
     */
    static renderCompressionCard(summary: {
        id: string;
        sourceTurnStart: number;
        sourceTurnEnd: number;
        originalTokens: number;
        compressedTokens: number;
        resolvedGoals: readonly string[];
        pendingGoals: readonly string[];
        summaryText: string;
    }): string;
    /**
     * Renders the Agent Wallet ANSI Dashboard.
     */
    static renderWalletDashboard(metrics: {
        totalTrackedWallets: number;
        totalPortfolioValueUsd: number;
        chainDistribution: Readonly<Record<string, number>>;
        totalSimulations: number;
        totalQuotes: number;
        totalDeFiPositions: number;
    }): string;
    /**
     * Renders an interactive wallet portfolio card.
     */
    static renderWalletCard(portfolio: {
        address: string;
        chain: string;
        ensName?: string;
        nativeBalance: number;
        nativeSymbol: string;
        totalPortfolioValueUsd: number;
        tokens: readonly {
            symbol: string;
            balance: number;
            totalValueUsd: number;
        }[];
    }): string;
    /**
     * Renders the Agent Profile ANSI Dashboard.
     */
    static renderProfileDashboard(metrics: {
        totalProfiles: number;
        activeProfiles: number;
        suspendedProfiles: number;
        archivedProfiles: number;
        totalBoundSessions: number;
        categoryDistribution: Readonly<Record<string, number>>;
    }): string;
    /**
     * Renders an interactive profile descriptor card.
     */
    static renderProfileCard(profile: {
        id: string;
        name: string;
        description: string;
        category?: string;
        icon?: string;
        status: string;
        modelPreference?: string;
        soulPrompt: string;
        customAxioms?: readonly string[];
    }): string;
    /**
     * Renders the Title & Epistemic Insights ANSI Dashboard.
     */
    static renderTitleInsightsDashboard(metrics: {
        totalTitles: number;
        userCustomTitles: number;
        llmUpgradedTitles: number;
        instantDerivedTitles: number;
        totalActivityEvents: number;
        totalCostUsd: number;
        averageLatencyMs: number;
    }): string;
    /**
     * Renders an interactive session title card.
     */
    static renderSessionTitleCard(record: {
        sessionId: string;
        title: string;
        provenance: string;
        costUsd: number;
        latencyMs: number;
    }): string;
    /**
     * Renders the Dollar-Denominated Billing & Dual Token Bar ANSI Dashboard.
     */
    static renderBillingUsageDashboard(model: {
        status: string;
        totalSpendableUsd: number;
        planRemainingUsd: number;
        planAllowanceUsd: number;
        topupRemainingUsd: number;
        planBar?: {
            pctUsed?: number;
            fillFraction: number;
        };
        topupBar?: {
            fillFraction: number;
        };
    }): string;
    /**
     * Renders an interactive billing transaction card.
     */
    static renderBillingTransactionCard(tx: {
        id: string;
        type: string;
        amountUsd: number;
        planDebitedUsd: number;
        topupDebitedUsd: number;
        reason?: string;
    }): string;
    /**
     * Renders the Async Context & Security Governance ANSI Dashboard.
     */
    static renderThreadContextDashboard(metrics: {
        totalContextsSpawned: number;
        activeContextCount: number;
        totalExecutionsWrapped: number;
        totalApprovalsInherited: number;
        totalFailClosedBlocks: number;
    }): string;
    /**
     * Renders an interactive thread context descriptor card.
     */
    static renderThreadContextCard(desc: {
        contextId: string;
        parentSessionId: string;
        platform: string;
        isInteractive: boolean;
        hasApprovalCallback: boolean;
        hasSudoCallback: boolean;
    }): string;
    /**
     * Renders the Background Review & Post-Turn Self-Improvement ANSI Dashboard.
     */
    static renderBackgroundReviewDashboard(summary: {
        totalReviews: number;
        totalCandidateFacts: number;
        totalCandidateSkills: number;
        healthStatus: string;
        latestTurnIndex: number;
    }): string;
    /**
     * Renders an interactive turn review descriptor card.
     */
    static renderTurnReviewCard(review: {
        reviewId: string;
        turnIndex: number;
        userGoal: string;
        assistantActionSummary: string;
        factsCount: number;
        skillsCount: number;
        durationMs: number;
    }): string;
    /**
     * Renders the Diagnostic Doctor & Live Health Probing ANSI Dashboard.
     */
    static renderDiagnosticDoctorDashboard(report: {
        reportId: string;
        overallHealth: string;
        totalChecks: number;
        healthyCount: number;
        warningCount: number;
        criticalCount: number;
        durationMs: number;
    }): string;
    /**
     * Renders an interactive diagnostic check descriptor card.
     */
    static renderDiagnosticCheckCard(check: {
        checkId: string;
        category: string;
        severity: string;
        message: string;
    }): string;
    /**
     * Renders the Identity Federation & Token Lease Vault ANSI Dashboard.
     */
    static renderIdentityFederationDashboard(summary: {
        activeLeases: number;
        pendingAuths: number;
        expiredLeases: number;
        healthStatus: string;
        providers: readonly string[];
    }): string;
    /**
     * Renders an interactive token lease descriptor card.
     */
    static renderTokenLeaseCard(lease: {
        leaseId: string;
        providerId: string;
        tier: string;
        scope: string;
        expiresAt: number;
    }): string;
    /**
     * Renders the Session Archive & Cold Storage Vault ANSI Dashboard.
     */
    static renderSessionArchiveDashboard(summary: {
        totalArchives: number;
        totalSizeBytes: number;
        healthStatus: string;
        markdownCount: number;
        htmlCount: number;
        jsonlCount: number;
        binaryCount: number;
    }): string;
    /**
     * Renders an interactive archive manifest descriptor card.
     */
    static renderArchiveManifestCard(manifest: {
        archiveId: string;
        sessionId: string;
        format: string;
        turnCount: number;
        totalSizeBytes: number;
        sha256Checksum: string;
    }): string;
    /**
     * Renders the Enterprise Integrations Hub ANSI Dashboard.
     */
    static renderIntegrationsDashboard(summary: {
        totalConnections: number;
        activeConnections: number;
        totalRecipes: number;
        totalRequests: number;
        overallStatus: string;
    }): string;
    /**
     * Renders an interactive integration recipe descriptor card.
     */
    static renderIntegrationRecipeCard(recipe: {
        recipeId: string;
        title: string;
        category: string;
        triggerEvent: string;
        stepsCount: number;
        executionCount: number;
    }): string;
    /**
     * Renders the Verification Evidence & Quality Gates ANSI Dashboard.
     */
    static renderVerificationEvidenceDashboard(summary: {
        totalEvidence: number;
        passedCount: number;
        failedCount: number;
        passRatePercent: number;
        unverifiedFilesCount: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive verification evidence descriptor card.
     */
    static renderVerificationEvidenceCard(record: {
        id: string;
        kind: string;
        scope: string;
        command: string;
        passed: boolean;
        durationMs: number;
        exitCode: number;
    }): string;
    /**
     * Renders the Patch Mutation & Staged Files ANSI Dashboard.
     */
    static renderPatchMutationDashboard(summary: {
        totalStaged: number;
        totalCommitted: number;
        totalReverted: number;
        totalBytesStaged: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive patch operation descriptor card.
     */
    static renderPatchOperationCard(op: {
        filePath: string;
        type: string;
        hunksCount: number;
        newPath?: string;
    }): string;
    /**
     * Renders the Skill Tree Linter ANSI Dashboard.
     */
    static renderSkillLinterDashboard(summary: {
        totalSkills: number;
        cleanSkills: number;
        totalErrors: number;
        totalWarnings: number;
        complianceRate: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive skill lint finding descriptor card.
     */
    static renderSkillLintFindingCard(finding: {
        ruleCode: string;
        severity: string;
        message: string;
        file?: string;
        suggestedFix?: string;
    }): string;
    /**
     * Renders the Terminal Output Cleaner ANSI Dashboard.
     */
    static renderTerminalCleanerDashboard(summary: {
        totalCleaned: number;
        ansiStripped: number;
        controlFiltered: number;
        blockedWrites: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive terminal clean event card.
     */
    static renderTerminalCleanEventCard(event: {
        id: string;
        mode: string;
        originalLength: number;
        cleanedLength: number;
        ansiCodesCount: number;
    }): string;
    /**
     * Renders the Streaming Scrubber ANSI Dashboard.
     */
    static renderStreamingScrubberDashboard(summary: {
        totalDeltas: number;
        suppressedChunks: number;
        blocksEncountered: number;
        activeSessions: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive streaming scrubber event card.
     */
    static renderStreamingScrubberEventCard(event: {
        id: string;
        sessionId: string;
        turnIndex: number;
        deltaSize: number;
        emittedSize: number;
        inBlock: boolean;
    }): string;
    /**
     * Renders the Self-Repository Mutation Guard ANSI Dashboard.
     */
    static renderSelfRepoGuardDashboard(summary: {
        totalInspected: number;
        blockedMutations: number;
        safePassed: number;
        foreignAllowed: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive self-repo guard incident card.
     */
    static renderSelfRepoGuardIncidentCard(incident: {
        incidentId: string;
        operation: string;
        command: string;
        targetPath: string;
        reason: string;
    }): string;
    /**
     * Renders the Preflight Threat Gate ANSI Dashboard.
     */
    static renderPreflightDashboard(summary: {
        totalScans: number;
        totalBlocked: number;
        totalWarned: number;
        totalAllowed: number;
        breakerTripped: boolean;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive preflight threat card.
     */
    static renderPreflightThreatCard(finding: {
        category: string;
        severity: string;
        description: string;
        matchedPattern: string;
        remediation: string;
    }): string;
    /**
     * Renders the Schema Sanitizer ANSI Dashboard.
     */
    static renderSchemaSanitizerDashboard(summary: {
        totalSchemas: number;
        renamedKeys: number;
        collapsedUnions: number;
        strippedSiblings: number;
        cleanedCombinators: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive schema sanitization event card.
     */
    static renderSchemaSanitizationEventCard(event: {
        eventId: string;
        schemaName: string;
        renamedKeyCount: number;
        mutationsApplied: readonly string[];
        warnings: readonly string[];
    }): string;
    /**
     * Renders the OSV Vulnerability Scanner ANSI Dashboard.
     */
    static renderOsvDashboard(summaryOrSubstrate: any): string;
    /**
     * Renders an interactive OSV advisory finding card.
     */
    static renderOsvAdvisoryCard(advisory: {
        id: string;
        summary: string;
        isMalware: boolean;
        published?: string;
    }): string;
    /**
     * Renders the Prompt Cache Optimizer ANSI Dashboard.
     */
    static renderPromptCacheDashboard(summary: {
        totalEnvelopes: number;
        totalBreakpoints: number;
        totalTokensCached: number;
        sanitizedReasonings: number;
        coveragePercent: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive prompt cache breakpoint card.
     */
    static renderPromptCacheBreakpointCard(breakpoint: {
        breakpointIndex: number;
        target: string;
        breakpointType: string;
        byteOffset: number;
        tokenEstimate: number;
    }): string;
    /**
     * Renders the Progressive Tool Disclosure ANSI Dashboard.
     */
    static renderToolDisclosureDashboard(summary: {
        totalRegistered: number;
        eagerCount: number;
        deferredCount: number;
        activatedCount: number;
        activeTier: string;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive tool descriptor card.
     */
    static renderToolDisclosureCard(tool: {
        name: string;
        namespace: string;
        description: string;
        isCore: boolean;
        isActivated: boolean;
        tags: readonly string[];
    }): string;
    /**
     * Renders the Subdirectory Hints ANSI Dashboard.
     */
    static renderSubdirHintsDashboard(summary: {
        totalHints: number;
        totalLoadedDirectories: number;
        totalBytesInjected: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive subdirectory hint card.
     */
    static renderSubdirHintCard(hint: {
        filename: string;
        relativeDirectory: string;
        charCount: number;
        contentDigest: string;
    }): string;
    /**
     * Renders the Heredoc Terminal ANSI Dashboard.
     */
    static renderHeredocTerminalDashboard(summary: {
        totalSanitizations: number;
        totalMaskedBodies: number;
        totalDangerousCommandsBlocked: number;
        healthStatus: string;
    }): string;
    /**
     * Renders an interactive heredoc sanitization card.
     */
    static renderHeredocSanitizationCard(card: {
        recordId: string;
        riskLevel: string;
        hasHeredocs: boolean;
        maskedBodiesCount: number;
        originalCommandPreview: string;
    }): string;
    /**
     * Renders the SSRF Defense Firewall & URL Safety ANSI Dashboard.
     */
    static renderUrlSafetyDashboard(metrics: {
        totalChecks: number;
        allowedCount: number;
        blockedMetadataCount: number;
        blockedPrivateCount: number;
        blockedLoopbackCount: number;
        blockedCustomCount: number;
        status?: string;
    }): string;
    /**
     * Renders an interactive URL safety check card.
     */
    static renderUrlSafetyCard(card: {
        checkId: string;
        normalizedUrl: string;
        hostname: string;
        verdict: string;
        isSafe: boolean;
        category?: string;
        resolvedIps?: string[];
        reason?: string;
    }): string;
    /**
     * Renders the Tool Execution Segmenter & Loop Guardrail ANSI Dashboard.
     */
    static renderToolExecutionGuardDashboard(metrics: {
        totalPlansPlanned: number;
        totalSegmentsExecuted: number;
        totalViolationsDetected: number;
        parallelBatchesCreated: number;
        sequentialBarriersEnforced: number;
        blockedInvocations: number;
        abortedTurns: number;
    }): string;
    /**
     * Renders an interactive Tool Execution Batch Segment card.
     */
    static renderToolExecutionSegmentCard(card: {
        segmentIndex: number;
        mode: string;
        toolCalls: readonly {
            toolName: string;
        }[];
        isMutating: boolean;
    }): string;
    /**
     * Renders an interactive Tool Loop Violation card.
     */
    static renderToolExecutionViolationCard(card: {
        toolName: string;
        frameIndex: number;
        repetitionCount: number;
        actionTaken: string;
    }): string;
    private static formatCell;
}
