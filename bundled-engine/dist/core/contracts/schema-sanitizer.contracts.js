/**
 * schema-sanitizer.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Deterministic Tool Parameter Schema Sanitizer,
 * Non-Conforming Key Bidirectional Rewriter & LLM GBNF Grammar Firewall Subsystem (Phase 139 / ADR-115 / Target #80).
 */
export const PROPERTY_KEY_REGEX = /^[a-zA-Z0-9_.-]{1,64}$/;
export const PROPERTY_KEY_INVALID_CHARS_REGEX = /[^a-zA-Z0-9_.-]/g;
export const FORBIDDEN_REF_SIBLING_KEYWORDS = new Set(["default"]);
export const TOP_LEVEL_FORBIDDEN_COMBINATORS = new Set([
    "allOf",
    "anyOf",
    "oneOf",
    "enum",
    "not",
]);
export const DEFAULT_SCHEMA_SANITIZER_CONFIG = {
    enabled: true,
    enforceConformingKeys: true,
    collapseNullableUnions: true,
    stripRefSiblings: true,
    stripTopLevelCombinators: true,
    maxPropertyKeyLength: 64,
};
