export interface ValidationResult {
    valid: boolean;
    errors: string[];
}
/**
 * ToolCallSchemaValidator.
 * Absorbed in Pass 61 (ADR-034 / ADR-012).
 *
 * Validates tool execution parameter schemas before handler dispatch.
 */
export declare class ToolCallSchemaValidator {
    validate(params: Record<string, unknown>, requiredKeys: string[]): ValidationResult;
}
