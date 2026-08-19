/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 169: Zero-Dependency Broccoli TSP Policy Plugin
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/TspPolicyPlugin.ts.
 * Implements configurable architectural enforcement themes (strict, relaxed, safety),
 * exception rule registry (whitelists and exclusions), and real-time layer boundary policy evaluation. Zero external npm dependencies.
 */
export class BroccoliTspPolicyPlugin {
    theme;
    exceptions = [];
    constructor(theme = "safety") {
        this.theme = theme;
    }
    /**
     * Sets the active enforcement theme.
     */
    setTheme(theme) {
        this.theme = theme;
    }
    /**
     * Returns current enforcement theme.
     */
    getTheme() {
        return this.theme;
    }
    /**
     * Registers a file extension bypass exception rule.
     */
    addExceptionRule(rule) {
        this.exceptions.push(rule);
    }
    /**
     * Checks whether a given file path is exempted by an exception rule.
     */
    isExempted(filePath) {
        return this.exceptions.some((e) => filePath.endsWith(e.extension));
    }
    /**
     * Evaluates architectural compliance based on active enforcement theme.
     */
    evaluatePolicy(filePath, lineCount, hasLayerTag) {
        const violations = [];
        if (this.isExempted(filePath)) {
            return { passed: true, theme: this.theme, violations: [] };
        }
        if (this.theme === "strict") {
            if (!hasLayerTag) {
                violations.push("Strict Theme: File lacks mandatory architectural [LAYER: ...] header tag.");
            }
            if (lineCount > 300) {
                violations.push(`Strict Theme: File length (${lineCount} lines) exceeds 300-line strict limit.`);
            }
        }
        else if (this.theme === "safety") {
            if (lineCount > 1500) {
                violations.push(`Safety Theme: File length (${lineCount} lines) exceeds 1500-line safety threshold.`);
            }
        }
        return {
            passed: violations.length === 0,
            theme: this.theme,
            violations,
        };
    }
}
