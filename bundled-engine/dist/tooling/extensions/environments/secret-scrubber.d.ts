import type { ISecretScrubber } from "../../../core/contracts/environment.contracts.js";
/**
 * Deterministic Secret Scrubber.
 *
 * Sanitizes sensitive environment variables and command payloads to prevent
 * accidental API key or credential leakage to sub-processes and containers.
 */
export declare class SecretScrubber implements ISecretScrubber {
    private static readonly SECRET_KEY_PATTERNS;
    private static readonly SECRET_INLINE_PATTERNS;
    isSecretKey(key: string): boolean;
    scrubEnvironment(env: Readonly<Record<string, string>>): Record<string, string>;
    scrubCommandString(command: string): string;
}
