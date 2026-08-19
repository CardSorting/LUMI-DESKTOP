/**
 * stealth-browser.contracts.ts
 *
 * Core contracts, enums, interfaces, and constants for Camoufox Anti-Fingerprinting
 * Stealth Browser Engine, Accessibility Ref Navigation, Loopback Rewriter, and
 * Session Persistence Subsystem (Phase 111 / ADR-087 / Target #44).
 */
export const LOOPBACK_HOSTS = ["localhost", "127.0.0.1", "0.0.0.0", "::1"];
export const DOCKER_INTERNAL_HOST = "host.docker.internal";
export const DEFAULT_VIEWPORT = {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
};
