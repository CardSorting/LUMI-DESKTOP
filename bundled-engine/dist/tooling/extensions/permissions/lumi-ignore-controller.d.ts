/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 112: Lumi Ignore Policy Controller
 *
 * Controls LLM access to files by enforcing ignore patterns (.lumiignore / .gitignore).
 * Maintains policy generation counters, pattern matching, and access decision caching.
 */
import { BroccoliApprovalPolicyEngine } from "./broccolidb-approval-policy.js";
export interface IgnorePolicyStatus {
    hasPolicyFile: boolean;
    policyGeneration: number;
    activePatternsCount: number;
    cachedDecisionsCount: number;
}
/**
 * Parses ignore pattern rules (.gitignore / .lumiignore style).
 */
export declare class LumiIgnorePolicyController {
    private readonly cwd;
    private readonly ignorePatterns;
    private readonly accessDecisionCache;
    private readonly MAX_DECISION_CACHE;
    private policyGeneration;
    private hasPolicyFile;
    readonly approvalPolicyEngine: BroccoliApprovalPolicyEngine;
    constructor(cwd?: string);
    /**
     * Initializes policy loading from workspace .lumiignore / .gitignore.
     */
    initialize(): Promise<void>;
    /**
     * Refreshes policy patterns from disk.
     */
    refreshPolicy(): Promise<void>;
    private parsePatterns;
    /**
     * Evaluates if a target relative or absolute file path is ignored by policy.
     */
    isIgnored(targetPath: string): boolean;
    private matchPattern;
    /**
     * Returns current policy metrics.
     */
    getStatus(): IgnorePolicyStatus;
}
