/**
 * broccoli-voice-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for real-time audio chunk ring buffering,
 * voice session state management, and profile registries.
 */
import type { VoiceProfile, VoiceSessionState, VoiceWorkspaceSnapshot } from "../../../core/contracts/voice.contracts.js";
export declare class BroccoliVoiceSubstrate {
    private readonly sessions;
    private readonly profiles;
    private readonly audioRingBuffers;
    private readonly maxChunksPerSession;
    constructor(maxChunksPerSession?: number);
    private initDefaultProfiles;
    getOrCreateSession(sessionId: string): VoiceSessionState;
    setRecordingState(sessionId: string, isRecording: boolean): void;
    setPlayingState(sessionId: string, isPlaying: boolean): void;
    setActiveProfile(sessionId: string, profileId: string): boolean;
    pushAudioChunk(sessionId: string, data: Uint8Array, isFinal?: boolean): void;
    drainAudioBuffer(sessionId: string): Uint8Array;
    appendTranscript(sessionId: string, text: string): void;
    listProfiles(): readonly VoiceProfile[];
    registerProfile(profile: VoiceProfile): void;
    captureSnapshot(): VoiceWorkspaceSnapshot;
    restoreSnapshot(snapshot: VoiceWorkspaceSnapshot): void;
    clear(): void;
}
