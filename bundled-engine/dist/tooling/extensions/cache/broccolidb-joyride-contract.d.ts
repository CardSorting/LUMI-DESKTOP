/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 172: Zero-Dependency Broccoli JoyRide Contract Verifier
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/joyride/JoyRideContract.ts.
 * Enforces frozen JoyRide public API contracts, preventing internal implementation detail leakage
 * across export surfaces and verifying integration import boundaries. Zero external npm dependencies.
 */
export declare const JOYRIDE_FORBIDDEN_EXPORTS: readonly ["lookupCommandResult", "storeCommandResult", "lookupGrepResult", "storeGrepResult", "JoyRideIntegration", "JoyRideCache", "createCommandResultCacheKey", "createGrepResultCacheKey"];
export interface ContractValidationResult {
    valid: boolean;
    leakedSymbols: string[];
}
export declare class BroccoliJoyRideContractVerifier {
    /**
     * Validates an exported symbol list against JoyRide encapsulation rules.
     */
    validateExportSurface(exportedSymbols: string[]): ContractValidationResult;
}
