/**
 * multimodal-vision-tool-suite.ts
 *
 * Model tool suite exposing multimodal vision perception, image generation,
 * metadata extraction, and semantic description:
 * - `vision_inspect`: Inspects an image file for dimensions and format.
 * - `vision_generate`: Generates an image matching specifications.
 * - `vision_describe`: Performs semantic visual captioning.
 * - `vision_session_status`: Queries vision inspection and generation history.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { MultimodalVisionSupervisor } from "../../../agents/extensions/vision/multimodal-vision-supervisor.js";
export declare class MultimodalVisionToolSuite {
    private readonly supervisor;
    constructor(supervisor: MultimodalVisionSupervisor);
    getTools(): ToolDefinition[];
}
