/**
 * url-safety.contracts.ts
 *
 * Core contracts, data types, and invariants for
 * SSRF Defense Firewall, Cloud Metadata & Private IP Blocker, and URL Normalizer
 * (Phase 118 / ADR-094 / Target #87).
 */
export const CLOUD_METADATA_IPS = [
    "169.254.169.254", // AWS, GCP, Azure metadata
    "169.254.170.2", // AWS ECS task metadata
    "100.100.100.200", // Alibaba Cloud metadata
];
export const CLOUD_METADATA_HOSTS = [
    "metadata.google.internal",
    "metadata.local",
    "instance-data",
];
export const DEFAULT_URL_SAFETY_CONFIG = {
    allowPrivateUrls: false,
    allowLocalhost: false,
    customBlockedHosts: [],
    customAllowedHosts: [],
    maxRedirects: 5,
    enforceTls: false,
};
