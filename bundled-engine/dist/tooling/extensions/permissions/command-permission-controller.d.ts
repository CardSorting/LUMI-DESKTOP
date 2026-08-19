export interface CommandPermissionRule {
    allow?: string[];
    deny?: string[];
    allowRedirects?: boolean;
}
export interface PermissionValidationResult {
    allowed: boolean;
    reason: string;
    blockedSegment?: string;
}
/**
 * CommandPermissionController & Security Guardrails.
 * Absorbed from packages/codemarie/src/core/permissions (Pass 14 / ADR-012).
 *
 * Enforces shell execution security guardrails, allowlists/denylists, and
 * dangerous command pattern detection prior to terminal execution in AnchoredHands.
 */
export declare class CommandPermissionController {
    private readonly defaultDenyPatterns;
    private ruleConfig;
    constructor(ruleConfig?: CommandPermissionRule);
    validateCommand(command: string): PermissionValidationResult;
}
