/**
 * speech-normalizer-tool-suite.ts
 *
 * Model tool definitions exposing Speech Text Normalizer, Non-Spoken Block Stripper,
 * and Phonetic Lexicon Subsystem to agents and CLI (Phase 115 / ADR-091 / Target #48).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { SpeechNormalizerSupervisor } from "../../../agents/extensions/speech_normalizer/speech-normalizer-supervisor.js";
export declare class SpeechNormalizerToolSuite {
    private readonly supervisor;
    constructor(supervisor: SpeechNormalizerSupervisor);
    getTools(): ToolDefinition[];
}
