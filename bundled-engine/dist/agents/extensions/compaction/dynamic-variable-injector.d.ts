/**
 * DynamicVariableInjector.
 * Absorbed in Pass 71 (ADR-037 / ADR-012).
 *
 * Injects dynamic environment variables (OS, timestamp, cwd, shell) into system prompts.
 */
export declare class DynamicVariableInjector {
    getStandardVariables(cwd: string, modelName: string): Record<string, string>;
}
