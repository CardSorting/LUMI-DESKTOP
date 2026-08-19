/**
 * deterministic-heredoc-sanitizer.ts
 *
 * Conservative shell heredoc sanitizer, delimiter parser, nested scope guard,
 * equal-line newline substituter, and canonical multi-line script heredoc generator.
 *
 * Adapted and elevated from Wolfram Ravenwolf's security-hardened parser
 * (Phase 110 / ADR-086 / Target #43).
 */
import { type HeredocInterpreterType, type HeredocOperatorSpec, type HeredocSanitizationResult, type CommandSafetyClassification, type ScriptHeredocOptions, type ScriptHeredocResult } from "../../../core/contracts/heredoc-terminal.contracts.js";
export declare class DeterministicHeredocSanitizer {
    /**
     * Blank inert quoted spans without erasing shell-active substitutions.
     */
    maskSimpleQuotes(command: string): string;
    /**
     * Check if a quote-masked opener contains nested executable syntax.
     */
    containsNestedShellScope(maskedOpener: string): boolean;
    /**
     * Parse one active '<<' redirection and return delimiter metadata.
     */
    parseHeredocOperator(command: string, index: number): HeredocOperatorSpec | null;
    /**
     * Scan one logical shell command unit.
     */
    scanHeredocCommandUnit(command: string, start: number): {
        endIndex: number;
        specs: HeredocOperatorSpec[];
        unknownOperator: boolean;
        hasListOperator: boolean;
    };
    /**
     * Find the offset after an exact shell heredoc terminator line.
     */
    findHeredocClose(command: string, bodyStart: number, delimiter: string, stripTabs: boolean): {
        bodyEnd: number;
        closeEnd: number;
    } | null;
    /**
     * Detect interpreter from command opener text.
     */
    detectInterpreter(commandOpener: string): HeredocInterpreterType;
    /**
     * Mask inert heredoc bodies while leaving real command syntax visible.
     * Preserves exact line numbers by replacing masked bodies with equal-count newlines.
     */
    stripInertHeredocBodies(command: string): HeredocSanitizationResult;
    /**
     * Classify command safety and detect risky shell patterns.
     */
    classifyCommandSafety(command: string): CommandSafetyClassification;
    /**
     * Synthesize canonical quoted heredoc wrapper command for multi-line scripts.
     */
    synthesizeScriptHeredoc(scriptContent: string, options?: ScriptHeredocOptions): ScriptHeredocResult;
    /**
     * Formats a sanitization result into a clean one-line status summary.
     */
    formatSanitizationResult(result: HeredocSanitizationResult): string;
    /**
     * Formats a safety classification into a concise status tag.
     */
    formatSafetyClassification(classification: CommandSafetyClassification): string;
    /**
     * Evaluates if a command opener matches known safe inert consumers.
     */
    isInertHeredocConsumer(commandOpener: string): boolean;
}
