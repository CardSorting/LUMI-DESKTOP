/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 169: Zero-Dependency Broccoli TSP Policy Plugin
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/TspPolicyPlugin.ts.
 * Implements configurable architectural enforcement themes (strict, relaxed, safety),
 * exception rule registry (whitelists and exclusions), and real-time layer boundary policy evaluation. Zero external npm dependencies.
 */
export type EnforcementTheme = "strict" | "relaxed" | "safety";
export interface ExceptionRule {
    type: "whitelist" | "exclusion";
    extension: string;
    notes?: string;
}
export interface PolicyEvaluationResult {
    passed: boolean;
    theme: EnforcementTheme;
    violations: string[];
}
export declare class BroccoliTspPolicyPlugin {
    private theme;
    private readonly exceptions;
    constructor(theme?: EnforcementTheme);
    /**
     * Sets the active enforcement theme.
     */
    setTheme(theme: EnforcementTheme): void;
    /**
     * Returns current enforcement theme.
     */
    getTheme(): EnforcementTheme;
    /**
     * Registers a file extension bypass exception rule.
     */
    addExceptionRule(rule: ExceptionRule): void;
    /**
     * Checks whether a given file path is exempted by an exception rule.
     */
    isExempted(filePath: string): boolean;
    /**
     * Evaluates architectural compliance based on active enforcement theme.
     */
    evaluatePolicy(filePath: string, lineCount: number, hasLayerTag: boolean): PolicyEvaluationResult;
}
