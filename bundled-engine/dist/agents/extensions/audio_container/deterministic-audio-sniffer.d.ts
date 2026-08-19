/**
 * deterministic-audio-sniffer.ts
 *
 * Deterministic magic-byte audio/AV container sniffer, RIFF form-type parser,
 * ISO ftyp brand splitter, 0xFF 0xFx sync word disambiguator, and extension repairer
 * (Phase 114 / ADR-090 / Target #47).
 */
import { type AudioContainerId, type AudioSniffResult } from "../../../core/contracts/audio-container.contracts.js";
export declare class DeterministicAudioSniffer {
    private static readonly OGG_HEADER;
    private static readonly FLAC_HEADER;
    private static readonly RIFF_HEADER;
    private static readonly WAVE_HEADER;
    private static readonly ID3_HEADER;
    private static readonly FTYP_HEADER;
    private static readonly WEBM_HEADER;
    private static readonly MP4_AUDIO_BRANDS;
    /**
     * Sniff raw binary buffer to determine container ID from magic bytes.
     * Returns undefined if unrecognized or image (e.g. RIFF/WEBP).
     */
    sniffContainer(data: Uint8Array | Buffer): AudioContainerId | undefined;
    /**
     * Sniff and return canonical extension, mapping mp4 to .m4a in audio contexts.
     */
    sniffAudioExt(data: Uint8Array | Buffer, fallbackExt?: string): string;
    /**
     * Perform comprehensive sniff and extension reconciliation.
     */
    sniffAndRepair(data: Uint8Array | Buffer, claimedPathOrExt?: string): AudioSniffResult;
    /**
     * Repair filename with proper extension based on binary sniff.
     */
    repairFilename(data: Uint8Array | Buffer, filename: string): string;
    private extractExtension;
}
