/**
 * deterministic-image-codec.ts
 *
 * High-performance zero-GC in-memory binary image header decoder,
 * aspect ratio calculator, and synthetic image generator.
 */
import type { ImageMetadata } from "../../../core/contracts/vision.contracts.js";
export declare class DeterministicImageCodec {
    /**
     * Decodes image format and dimensions directly from raw binary bytes.
     */
    decodeImageMetadata(data: Uint8Array): ImageMetadata;
    /**
     * Computes simplified aspect ratio using GCD.
     */
    calculateAspectRatio(width: number, height: number): string;
    /**
     * Generates a deterministic in-memory BMP image buffer for testing and mock perception.
     */
    generateSyntheticBmp(width?: number, height?: number, r?: number, g?: number, b?: number): Uint8Array;
    /**
     * Generates a deterministic SVG image string buffer.
     */
    generateSyntheticSvg(width?: number, height?: number, title?: string): Uint8Array;
}
