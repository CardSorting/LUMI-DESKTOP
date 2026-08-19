/**
 * security-risk-classifier.ts
 *
 * High-performance deterministic multi-tier risk taxonomy and security classifier.
 * Evaluates shell commands, file writes, and memory mutations against categorized threat patterns.
 */
import type { ApprovalActionType, RiskAssessmentResult } from "../../../core/contracts/arbiter.contracts.js";
export declare class SecurityRiskClassifier {
    /**
     * Evaluates an action and returns a comprehensive RiskAssessmentResult.
     */
    evaluate(actionType: ApprovalActionType, target: string, metadata?: Record<string, unknown>): RiskAssessmentResult;
    evaluateShellCommand(command: string): RiskAssessmentResult;
    evaluateFileMutation(filePath: string, metadata?: Record<string, unknown>): RiskAssessmentResult;
    evaluateSkillMutation(skillName: string, metadata?: Record<string, unknown>): RiskAssessmentResult;
    evaluateMemoryMutation(factKey: string, metadata?: Record<string, unknown>): RiskAssessmentResult;
}
