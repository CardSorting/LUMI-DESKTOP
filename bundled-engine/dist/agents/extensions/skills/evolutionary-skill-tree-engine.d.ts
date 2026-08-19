import type { IEvolutionarySkillEngine, SkillBulkMutationResult, SkillDslQueryFilter, SkillEvolutionSignal, SkillGroupBy, SkillGroupedLane, SkillHealthAuditReport, SkillMetricsReport, SkillNodeManifest, SkillSortBy, SkillSortDirection } from "../../../core/contracts/skills.contracts.js";
import { BroccoliSkillTreeSubstrate } from "../../../sessions/extensions/skills/broccoli-skill-tree-substrate.js";
import type { SkillDesktopNotificationDispatcher } from "../../../tooling/extensions/skills/skill-notification-dispatcher.js";
export declare class EvolutionarySkillTreeEngine implements IEvolutionarySkillEngine {
    private readonly substrate;
    constructor(substrate: BroccoliSkillTreeSubstrate);
    getSubstrate(): BroccoliSkillTreeSubstrate;
    getNotificationDispatcher(): SkillDesktopNotificationDispatcher;
    /**
     * Evaluates turn trajectory Step_t to detect learning/evolution signals.
     */
    analyzeTrajectory(trajectory: {
        prompt: string;
        response: string;
        toolCalls?: readonly {
            name: string;
            args: unknown;
            result: unknown;
        }[];
        userCorrections?: readonly string[];
        tickIndex: number;
    }): readonly SkillEvolutionSignal[];
    /**
     * Computes Evolutionary Fitness F based on success rate, activity, and stability.
     */
    calculateFitness(node: SkillNodeManifest, currentTick: number): number;
    /**
     * Updates skill mastery score and upgrades tier upon reaching thresholds:
     * - Novice: 0-49%
     * - Adept: 50-74%
     * - Master: 75-89%
     * - Sovereign: 90-100%
     */
    updateMastery(nodeId: string, success: boolean): number;
    auditSkillHealth(skillId?: string): SkillHealthAuditReport;
    getSkillMetrics(): SkillMetricsReport;
    getGroupedSkills(groupBy?: SkillGroupBy, sortBy?: SkillSortBy, direction?: SkillSortDirection): readonly SkillGroupedLane[];
    querySkillsDsl(query: SkillDslQueryFilter | string): readonly SkillNodeManifest[];
    bulkUpdateSkills(skillIds: readonly string[], updates: Partial<Pick<SkillNodeManifest, "tier" | "lifecycleState" | "pinned" | "category">>): SkillBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportInteractiveHtmlView(skillId?: string): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
}
