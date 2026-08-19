/**
 * Native Nous Portal Provider, Attribution Tagging & Tool-Pool Entitlement Contracts
 * Reference: hermes-agent-main/agent/portal_tags.py, hermes_cli/nous_account.py, hermes_cli/auth.py
 * Subsystem: Target #73 / ADR-116
 */
export const DEFAULT_NOUS_PORTAL_URL = "https://portal.nousresearch.com";
export const DEFAULT_NOUS_INFERENCE_URL = "https://inference-api.nousresearch.com/v1";
export const DEFAULT_NOUS_CLIENT_ID = "lumi-cli";
export const NOUS_INFERENCE_INVOKE_SCOPE = "inference:invoke";
export const NOUS_BILLING_MANAGE_SCOPE = "billing:manage";
export const DEFAULT_NOUS_SCOPE = "inference:invoke billing:manage";
export const NOUS_TOOL_COVERAGE_CATEGORIES = [
    "firecrawl",
    "fal",
    "fal-video",
    "openai-audio",
    "browser-use",
    "modal",
];
