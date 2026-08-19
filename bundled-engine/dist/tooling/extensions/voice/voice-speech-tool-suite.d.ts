/**
 * voice-speech-tool-suite.ts
 *
 * Model tool suite exposing real-time speech-to-text, text-to-speech,
 * voice activity detection, and voice profile governance:
 * - `voice_transcribe`: Transcribes audio data or audio files.
 * - `voice_synthesize`: Synthesizes speech from text.
 * - `voice_list_profiles`: Lists available neural voice profiles.
 * - `voice_detect_activity`: Analyzes audio buffers for speech energy (VAD).
 * - `voice_session_status`: Inspects active voice session status.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { VoiceSpeechSupervisor } from "../../../agents/extensions/voice/voice-speech-supervisor.js";
export declare class VoiceSpeechToolSuite {
    private readonly supervisor;
    constructor(supervisor: VoiceSpeechSupervisor);
    getTools(): ToolDefinition[];
}
