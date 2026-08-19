/**
 * url-safety-tool-suite.ts
 *
 * Model tool definitions exposing SSRF Defense Firewall, Cloud Metadata & Private IP Blocker,
 * and URL Normalizer to autonomous agents (Phase 118 / ADR-094 / Target #87).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { UrlSafetySupervisor } from "../../../agents/extensions/url_safety/url-safety-supervisor.js";
import type { UrlSafetySnapshotManager } from "../../../sessions/extensions/url_safety/url-safety-snapshot-manager.js";
export declare class UrlSafetyToolSuite {
    private readonly supervisor;
    private readonly snapshotManager?;
    constructor(supervisor: UrlSafetySupervisor, snapshotManager?: UrlSafetySnapshotManager);
    getTools(): ToolDefinition[];
}
