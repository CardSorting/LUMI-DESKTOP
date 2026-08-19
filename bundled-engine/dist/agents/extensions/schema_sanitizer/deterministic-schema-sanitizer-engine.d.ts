/**
 * deterministic-schema-sanitizer-engine.ts
 *
 * Pure TypeScript deterministic JSON Schema AST transformer, key sanitizer,
 * and bidirectional tool argument restorer (Phase 139 / ADR-115 / Target #72).
 */
import type { SchemaSanitizationResult, SchemaSanitizerConfig } from "../../../core/contracts/schema-sanitizer.contracts.js";
export declare class DeterministicSchemaSanitizerEngine {
    /**
     * Deterministically sanitizes an OpenAI/Anthropic tool parameters schema.
     */
    sanitizeSchema(rawSchema: Record<string, unknown>, config: SchemaSanitizerConfig): SchemaSanitizationResult;
    /**
     * Maps sanitized property keys in model-emitted arguments back to original wire names.
     */
    unrenameToolArgs(paramsSchema: Record<string, unknown> | undefined, args: Record<string, unknown> | undefined): Record<string, unknown>;
    /**
     * Deterministically sanitizes an individual property key to match ^[a-zA-Z0-9_.-]{1,64}$.
     */
    sanitizePropertyKey(key: string, maxLen?: number): string;
    /**
     * Computes property key rename dictionary for a given properties object.
     */
    computePropertyKeyRenames(props: Record<string, unknown>): Record<string, string>;
    private sanitizeNode;
    private collapseNullableUnions;
    private stripRefSiblings;
    formatSanitizeResult(result: SchemaSanitizationResult): string;
    formatSanitizerMetrics(metrics: {
        totalSchemas: number;
        renamedKeys: number;
    }): string;
}
