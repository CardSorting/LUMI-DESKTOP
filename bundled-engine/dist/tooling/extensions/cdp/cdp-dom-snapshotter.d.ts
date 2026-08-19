import type { CdpDomSnapshot, CdpDialogEvent } from "../../../core/contracts/cdp.contracts.js";
export interface RawCdpNode {
    nodeId: number;
    nodeType: number;
    nodeName?: string;
    nodeValue?: string;
    attributes?: string[];
    children?: RawCdpNode[];
}
/**
 * Bounded semantic DOM tree snapshotter.
 *
 * Extracts accessible and interactive elements while filtering out
 * styling noise, SVGs, scripts, and heavy data blobs to minimize LLM token overhead.
 */
export declare class CdpDomSnapshotter {
    parseRawDom(targetId: string, url: string, title: string, rawRoot: RawCdpNode, pendingDialogs?: readonly CdpDialogEvent[], maxDepth?: number): CdpDomSnapshot;
    private renderTextSummary;
}
