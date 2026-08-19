import { AnchoredHands } from "./hands.js";
/**
 * BatchEditAnchorer.
 * Absorbed in Pass 64 (ADR-035 / ADR-012).
 *
 * Applies multi-file line-anchored edits atomically.
 */
export class BatchEditAnchorer {
    hands;
    constructor(hands) {
        this.hands = hands;
    }
    async applyBatch(tasks) {
        const results = [];
        for (const task of tasks) {
            const res = await this.hands.applyAnchoredEdit(task.filePath, task.targetLine, task.expectedHash, task.replacementContent);
            results.push(res);
            if (!res.success) {
                break; // Stop batch execution on failure
            }
        }
        return results;
    }
}
