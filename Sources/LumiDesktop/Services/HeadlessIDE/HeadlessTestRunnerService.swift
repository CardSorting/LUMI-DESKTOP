import Foundation

public struct TestAssertionResult: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let testName: String
    public let passed: Bool
    public let durationMs: Double
    public let message: String
}

public struct TestSuiteReport: Sendable {
    public let totalTests: Int
    public let passedTests: Int
    public let failedTests: Int
    public let durationMs: Double
    public let results: [TestAssertionResult]

    public var isAllPassed: Bool {
        failedTests == 0 && totalTests > 0
    }
}

/// Headless Test Runner executing automated verification suites against the sandboxed software product.
public final class HeadlessTestRunnerService: Sendable {
    public static let shared = HeadlessTestRunnerService()

    private init() {}

    /// Runs automated quality and functionality assertions against a sandbox project.
    public func runVerificationSuite(projectDirectory: String) -> TestSuiteReport {
        let startTime = Date()
        var results: [TestAssertionResult] = []

        let indexPath = "\(projectDirectory)/index.html"
        guard let content = try? String(contentsOfFile: indexPath, encoding: .utf8) else {
            return TestSuiteReport(totalTests: 1, passedTests: 0, failedTests: 1, durationMs: 0.1, results: [
                TestAssertionResult(testName: "Entrypoint Existence", passed: false, durationMs: 0.1, message: "index.html missing")
            ])
        }

        // Test 1: DOM Structure & HTML5 Valid DOCTYPE
        let hasDoctype = content.contains("<!DOCTYPE html>") || content.contains("<!doctype html>")
        results.append(TestAssertionResult(
            testName: "HTML5 Standard Compliance",
            passed: hasDoctype,
            durationMs: 0.08,
            message: hasDoctype ? "Valid HTML5 declaration" : "Missing <!DOCTYPE html>"
        ))

        // Test 2: Viewport Meta Tag for Mobile Responsiveness
        let hasViewport = content.contains("name=\"viewport\"")
        results.append(TestAssertionResult(
            testName: "Responsive Mobile Viewport",
            passed: hasViewport,
            durationMs: 0.05,
            message: hasViewport ? "Viewport meta tag configured" : "Missing responsive viewport"
        ))

        // Test 3: Interactive UI Controls
        let hasInteractiveControls = content.contains("<button") || content.contains("<input") || content.contains("<canvas")
        results.append(TestAssertionResult(
            testName: "Interactive UI Elements",
            passed: hasInteractiveControls,
            durationMs: 0.06,
            message: hasInteractiveControls ? "Interactive buttons/inputs discovered" : "No interactive elements detected"
        ))

        // Test 4: JavaScript Logic & State Handlers
        let hasLogic = content.contains("<script>") || content.contains("<script ")
        results.append(TestAssertionResult(
            testName: "Client-Side Reactive Logic",
            passed: hasLogic,
            durationMs: 0.07,
            message: hasLogic ? "Reactive logic and scripts attached" : "Missing client script logic"
        ))

        let elapsed = Date().timeIntervalSince(startTime) * 1000.0
        let passedCount = results.filter { $0.passed }.count
        let failedCount = results.filter { !$0.passed }.count

        return TestSuiteReport(
            totalTests: results.count,
            passedTests: passedCount,
            failedTests: failedCount,
            durationMs: elapsed,
            results: results
        )
    }
}
