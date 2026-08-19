/**
 * audio-container.contracts.ts
 *
 * Core contracts, enums, interfaces, and constants for Audio Container Magic-Byte Sniffer,
 * Streaming Audio Cache & Voice Extension Repair Subsystem (Phase 114 / ADR-090 / Target #47).
 */
export const CONTAINER_TO_EXT = {
    m4a: ".m4a",
    mp4: ".mp4",
    ogg: ".ogg",
    flac: ".flac",
    wav: ".wav",
    mp3: ".mp3",
    aac: ".aac",
    webm: ".webm",
};
export const CONTAINER_TO_MIME = {
    ogg: "audio/ogg",
    flac: "audio/flac",
    wav: "audio/wav",
    mp3: "audio/mpeg",
    aac: "audio/aac",
    m4a: "audio/mp4",
    mp4: "video/mp4",
    webm: "audio/webm",
};
export const MP4_AUDIO_BRANDS = ["m4a ", "m4b "];
