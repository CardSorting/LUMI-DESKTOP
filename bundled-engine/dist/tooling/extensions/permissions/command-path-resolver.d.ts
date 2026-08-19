import { BroccoliCommandSanitizer } from "./broccolidb-command-sanitizer.js";
import { BroccoliShellEnvironmentResolver } from "./broccolidb-shell-resolver.js";
/**
 * CommandPathResolver.
 * Absorbed from packages/utils/src/which.ts (Pass 47 / ADR-012).
 *
 * Resolves binary executable paths within the environment PATH variable cross-platform.
 */
export declare class CommandPathResolver {
    readonly sanitizer: BroccoliCommandSanitizer;
    readonly shellResolver: BroccoliShellEnvironmentResolver;
    which(commandName: string): Promise<string | undefined>;
}
