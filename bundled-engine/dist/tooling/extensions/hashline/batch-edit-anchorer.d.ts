import type { AnchoredEditResult } from "../../../core/contracts/tooling.contracts.js";
import { AnchoredHands } from "./hands.js";
export interface BatchEditTask {
    filePath: string;
    targetLine: number;
    expectedHash: string;
    replacementContent: string;
}
/**
 * BatchEditAnchorer.
 * Absorbed in Pass 64 (ADR-035 / ADR-012).
 *
 * Applies multi-file line-anchored edits atomically.
 */
export declare class BatchEditAnchorer {
    private readonly hands;
    constructor(hands: AnchoredHands);
    applyBatch(tasks: BatchEditTask[]): Promise<AnchoredEditResult[]>;
}
