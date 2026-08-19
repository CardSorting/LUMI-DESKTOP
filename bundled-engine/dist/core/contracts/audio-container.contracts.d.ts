/**
 * audio-container.contracts.ts
 *
 * Core contracts, enums, interfaces, and constants for Audio Container Magic-Byte Sniffer,
 * Streaming Audio Cache & Voice Extension Repair Subsystem (Phase 114 / ADR-090 / Target #47).
 */
export type AudioContainerId = "ogg" | "flac" | "wav" | "mp3" | "aac" | "m4a" | "mp4" | "webm";
export type AudioMimeType = "audio/ogg" | "audio/flac" | "audio/wav" | "audio/mpeg" | "audio/aac" | "audio/mp4" | "audio/webm" | "video/mp4";
export declare const CONTAINER_TO_EXT: Readonly<Record<AudioContainerId, string>>;
export declare const CONTAINER_TO_MIME: Readonly<Record<AudioContainerId, AudioMimeType>>;
export declare const MP4_AUDIO_BRANDS: readonly string[];
export interface AudioContainerDescriptor {
    readonly containerId: AudioContainerId;
    readonly canonicalExtension: string;
    readonly mimeType: AudioMimeType;
    readonly isAudioOnly: boolean;
    readonly magicByteDescription: string;
}
export interface AudioSniffResult {
    readonly containerId?: AudioContainerId;
    readonly canonicalExtension: string;
    readonly mimeType?: AudioMimeType;
    readonly recognized: boolean;
    readonly repairedExtension?: string;
    readonly isRepaired: boolean;
    readonly confidence: number;
}
export interface AudioCacheEntry {
    readonly cacheKey: string;
    readonly originalPathOrUrl: string;
    readonly containerId: AudioContainerId;
    readonly extension: string;
    readonly mimeType: AudioMimeType;
    readonly sizeBytes: number;
    readonly timestamp: number;
    readonly payloadBase64?: string;
    readonly metadata?: Record<string, unknown>;
}
export interface AudioWorkspaceSnapshot {
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly cachedEntries: readonly AudioCacheEntry[];
    readonly metrics: {
        readonly totalSniffs: number;
        readonly totalRepairs: number;
        readonly totalCachedBytes: number;
    };
}
