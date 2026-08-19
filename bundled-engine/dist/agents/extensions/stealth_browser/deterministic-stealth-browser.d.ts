/**
 * deterministic-stealth-browser.ts
 *
 * Anti-fingerprint profile generator, Docker loopback URL rewriter,
 * accessibility tree snapshotter, and ref-based interaction engine (Phase 111 / ADR-087 / Target #44).
 */
import { type StealthFingerprintProfile, type AccessibilitySnapshot, type RefInteractionAction, type RefInteractionResult, type UrlRewriteResult } from "../../../core/contracts/stealth-browser.contracts.js";
export declare class DeterministicStealthBrowser {
    /**
     * Deterministic profile-scoped identity and fingerprint generator.
     */
    createFingerprintProfile(profileName?: string, taskId?: string): StealthFingerprintProfile;
    /**
     * Deterministic Docker Loopback URL Rewriter.
     * Rewrites http://127.0.0.1:3000 or http://localhost:8080 to http://host.docker.internal:3000
     * when running inside containerized browser environments.
     */
    rewriteLoopbackUrl(urlStr: string, rewriteEnabled?: boolean): UrlRewriteResult;
    /**
     * Build accessibility tree snapshot with deterministic [ref=eX] identifiers.
     */
    buildAccessibilitySnapshot(tabId: string, url: string, title: string, rawNodes: readonly {
        role: string;
        name: string;
        value?: string;
        disabled?: boolean;
        checked?: boolean;
        children?: readonly any[];
        selector?: string;
    }[]): AccessibilitySnapshot;
    /**
     * Execute atomic interaction on accessibility element reference.
     */
    interactWithRef(snapshot: AccessibilitySnapshot, refId: string, action: RefInteractionAction, inputValue?: string): RefInteractionResult;
}
