/**
 * ArgumentCoercer.
 * Absorbed in Pass 62 (ADR-034 / ADR-012).
 *
 * Coerces stringified numbers and boolean flags in tool call inputs to native TypeScript primitives.
 */
export declare class ArgumentCoercer {
    coerce(params: Record<string, unknown>): Record<string, unknown>;
}
