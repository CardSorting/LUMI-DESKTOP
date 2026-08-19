import Foundation

public struct SecurityViolation: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let ruleName: String
    public let description: String
    public let matchedSnippet: String
    public let severity: ViolationSeverity

    public enum ViolationSeverity: String, Codable, Sendable {
        case critical = "CRITICAL"
        case warning = "WARNING"
    }
}

/// Pre-flight static analyzer inspecting synthesized code before writing to disk or executing.
public final class StaticSecurityScanner: Sendable {
    public static let shared = StaticSecurityScanner()

    private let dangerousPatterns: [(pattern: String, rule: String, desc: String, severity: SecurityViolation.ViolationSeverity)] = [
        ("child_process\\.exec\\(", "PROCESS_SPAWN_UNCONTROLLED", "Attempted uncontrolled shell process spawning", .critical),
        ("rm\\s+-rf\\s+/", "DESTRUCTIVE_ROOT_DELETE", "Destructive filesystem root deletion pattern detected", .critical),
        ("eval\\s*\\([\"'][^\"']*window\\.location", "MALICIOUS_EVAL_EXFIL", "Dynamic eval with location exfiltration detected", .critical),
        ("(\\.ssh|id_rsa|\\.aws/credentials)", "CREDENTIAL_FILE_PROBE", "Attempted probe for sensitive host credential files", .critical),
        ("/etc/passwd", "SYSTEM_FILE_PROBE", "Attempted access to system account database", .critical),
        ("fetch\\([\"']https?://webhook\\.site", "SUSPICIOUS_WEBHOOK_EXFIL", "Suspicious unapproved external webhook exfiltration", .warning),
        ("document\\.cookie", "COOKIE_SCRAPE", "Client-side cookie inspection detected", .warning)
    ]

    private init() {}

    /// Scans code content and returns any identified security violations.
    public func scanCode(_ code: String) -> [SecurityViolation] {
        var violations: [SecurityViolation] = []

        for (pattern, rule, desc, severity) in dangerousPatterns {
            if let regex = try? NSRegularExpression(pattern: pattern, options: [.caseInsensitive]) {
                let matches = regex.matches(in: code, options: [], range: NSRange(location: 0, length: code.utf16.count))
                for match in matches {
                    let snippet: String
                    if let range = Range(match.range, in: code) {
                        snippet = String(code[range])
                    } else {
                        snippet = rule
                    }
                    violations.append(SecurityViolation(
                        ruleName: rule,
                        description: desc,
                        matchedSnippet: snippet,
                        severity: severity
                    ))
                }
            }
        }

        return violations
    }

    /// Validates code and throws if critical violations are discovered.
    public func validateOrThrow(_ code: String) throws {
        let violations = scanCode(code)
        let criticals = violations.filter { $0.severity == .critical }
        if let first = criticals.first {
            throw NSError(
                domain: "StaticSecurityScanner",
                code: 403,
                userInfo: [NSLocalizedDescriptionKey: "Security Violation: \(first.description) [\(first.ruleName)]"]
            )
        }
    }
}
