import { estimateMessagesTokens, estimateTextTokens } from "../../../core/utilities/token-estimator.js";
export class BroccoliTokenEstimator {
    /**
     * Fast rough token count estimation based on character length ratio.
     */
    static roughTokenCountEstimation(content, bytesPerToken = 4) {
        if (bytesPerToken === 4) {
            return estimateTextTokens(content);
        }
        const safeRatio = Number.isFinite(bytesPerToken) && bytesPerToken > 0 ? bytesPerToken : 4;
        return content.length === 0 ? 0 : Math.max(1, Math.ceil(content.length / safeRatio));
    }
    /**
     * Estimates token usage for an array of structured text contents.
     */
    estimateMessages(contents) {
        return estimateMessagesTokens(contents.map((content) => ({ role: "user", content, timestamp: 0 })));
    }
    /**
     * Evaluates text token count against a defined context budget limit.
     */
    evaluateBudget(content, budgetLimit = 128_000, bytesPerToken = 4) {
        const estimatedTokens = BroccoliTokenEstimator.roughTokenCountEstimation(content, bytesPerToken);
        return {
            estimatedTokens,
            totalLength: content.length,
            bytesPerToken,
            exceedsBudget: estimatedTokens > budgetLimit,
            budgetLimit,
        };
    }
}
