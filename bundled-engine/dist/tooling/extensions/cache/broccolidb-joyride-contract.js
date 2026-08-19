/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 172: Zero-Dependency Broccoli JoyRide Contract Verifier
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/joyride/JoyRideContract.ts.
 * Enforces frozen JoyRide public API contracts, preventing internal implementation detail leakage
 * across export surfaces and verifying integration import boundaries. Zero external npm dependencies.
 */
export const JOYRIDE_FORBIDDEN_EXPORTS = [
    "lookupCommandResult",
    "storeCommandResult",
    "lookupGrepResult",
    "storeGrepResult",
    "JoyRideIntegration",
    "JoyRideCache",
    "createCommandResultCacheKey",
    "createGrepResultCacheKey",
];
export class BroccoliJoyRideContractVerifier {
    /**
     * Validates an exported symbol list against JoyRide encapsulation rules.
     */
    validateExportSurface(exportedSymbols) {
        const leakedSymbols = [];
        for (const sym of exportedSymbols) {
            if (JOYRIDE_FORBIDDEN_EXPORTS.includes(sym)) {
                leakedSymbols.push(sym);
            }
        }
        return {
            valid: leakedSymbols.length === 0,
            leakedSymbols,
        };
    }
}
