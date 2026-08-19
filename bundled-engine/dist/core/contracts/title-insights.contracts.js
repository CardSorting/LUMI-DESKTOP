/**
 * title-insights.contracts.ts
 *
 * Core contracts for Two-Stage Epistemic Session Title Generation,
 * Strict Provenance Hierarchy (user > llm > derived), Latent Cognitive Pattern
 * Extraction & Autonomous Conversation Insights Subsystem (Target #42 / Phase 109 / ADR-085).
 */
export const CONTROL_WRAPPERS = [
    ["<command-message>", "</command-message>"],
    ["<command-name>", "</command-name>"],
    ["<command-args>", "</command-args>"],
    ["<local-command-caveat>", "</local-command-caveat>"],
    ["<local-command-stderr>", "</local-command-stderr>"],
    ["<local-command-stdout>", "</local-command-stdout>"],
    ["<task-notification>", "</task-notification>"],
    ["<system-reminder>", "</system-reminder>"],
    ["<ide_opened_file>", "</ide_opened_file>"],
    ["<ide_selection>", "</ide_selection>"],
];
export const MACHINE_PREFIXES = [
    "[CONTEXT COMPACTION",
    "[LEGACY SUMMARY",
    "[Runtime note:",
    "[System note:",
    "[SYSTEM]",
    "[System: The active model for this chat has changed to ",
];
export const MAX_DERIVED_TITLE_CHARS = 48;
export const MAX_TITLE_INPUT_CHARS = 1000;
export const MAX_MODEL_TITLE_CHARS = 80;
