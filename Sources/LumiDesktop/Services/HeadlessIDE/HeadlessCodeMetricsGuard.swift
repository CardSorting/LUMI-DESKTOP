import Foundation

public struct CodeMetricsReport: Sendable {
    public let cyclomaticComplexityScore: Double
    public let maintainabilityIndex: Double
    public let estimatedLinesOfCode: Int
    public let isArchitectureClean: Bool
}

/// Headless Code Metrics & Cyclomatic Complexity Guard auditing modularity and maintainability.
public final class HeadlessCodeMetricsGuard: Sendable {
    public static let shared = HeadlessCodeMetricsGuard()

    private init() {}

    /// Audits cyclomatic complexity and architectural cleanliness of synthesized code.
    public func auditMetrics(htmlContent: String) -> CodeMetricsReport {
        let lines = htmlContent.components(separatedBy: .newlines).count

        // Count branching tokens (if, for, while, switch, catch, &&, ||)
        let branchingKeywords = ["if ", "else if ", "for ", "while ", "switch ", "catch ", "&&", "||", "? :"]
        var branches = 1
        for kw in branchingKeywords {
            branches += htmlContent.components(separatedBy: kw).count - 1
        }

        let complexity = Double(branches)
        let maintainability = max(20.0, 100.0 - (complexity * 1.2))

        return CodeMetricsReport(
            cyclomaticComplexityScore: complexity,
            maintainabilityIndex: maintainability,
            estimatedLinesOfCode: lines,
            isArchitectureClean: maintainability >= 65.0
        )
    }
}
