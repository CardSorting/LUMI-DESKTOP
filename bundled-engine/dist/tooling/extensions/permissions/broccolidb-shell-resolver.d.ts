/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 188: Zero-Dependency Broccoli Shell Environment Resolver
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/utils/shell.ts.
 * Platform-aware shell path detection (detectDefaultShell), system shell profile map generator (getSystemShellProfiles),
 * and terminal execution argument composition for macOS, Linux, and Windows. Zero external npm dependencies.
 */
export interface ShellProfile {
    name: string;
    executable: string;
    args: string[];
}
export declare class BroccoliShellEnvironmentResolver {
    private readonly platform;
    constructor(platform?: NodeJS.Platform);
    /**
     * Detects default shell path based on platform environment variables.
     */
    detectDefaultShell(): string;
    /**
     * Generates shell profiles supported by the operating system.
     */
    getSystemShellProfiles(): ShellProfile[];
    /**
     * Composes execution invocation arguments for a target command string.
     */
    composeInvocation(command: string): {
        executable: string;
        args: string[];
    };
}
