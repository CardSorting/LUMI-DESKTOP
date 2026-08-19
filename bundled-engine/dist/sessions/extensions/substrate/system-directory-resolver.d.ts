export interface SystemDirectories {
    homeDir: string;
    configDir: string;
    appDataDir: string;
    cacheDir: string;
    tempDir: string;
}
/**
 * SystemDirectoryResolver.
 * Absorbed from packages/utils/src/dirs.ts (Pass 46 / ADR-012).
 *
 * Resolves standard system configuration, app data, cache, and temporary directories cross-platform.
 */
export declare class SystemDirectoryResolver {
    private readonly appName;
    constructor(appName?: string);
    getDirectories(): SystemDirectories;
}
