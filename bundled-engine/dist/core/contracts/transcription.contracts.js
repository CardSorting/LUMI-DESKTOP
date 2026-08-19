/**
 * transcription.contracts.ts
 *
 * Core contracts, interfaces, and invariants for
 * Multi-Provider Speech-to-Text Transcription, Diarization & Audio Ingestion
 * (Phase 124 / ADR-100 / Target #57).
 */
export const DEFAULT_TRANSCRIPTION_CONFIG = {
    defaultProvider: "mock",
    fallbackProviders: ["local", "groq", "openai"],
    defaultModel: "whisper-1",
    defaultLanguage: "auto",
    enableDiarization: true,
    enablePunctuation: true,
    timeoutMs: 30000,
};
