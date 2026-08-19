import Foundation

/// Sanitizes environment variables to prevent host secrets or credential leaks to child processes.
public final class SandboxEnvironmentSanitizer: Sendable {
    public static let shared = SandboxEnvironmentSanitizer()

    private let sensitiveKeysBlacklist: Set<String> = [
        "OPENAI_API_KEY",
        "ANTHROPIC_API_KEY",
        "GEMINI_API_KEY",
        "AWS_ACCESS_KEY_ID",
        "AWS_SECRET_ACCESS_KEY",
        "AWS_SESSION_TOKEN",
        "GITHUB_TOKEN",
        "GH_TOKEN",
        "SSH_AUTH_SOCK",
        "DATABASE_URL",
        "STRIPE_SECRET_KEY",
        "PRIVATE_KEY"
    ]

    private init() {}

    /// Generates a sanitized environment dictionary for sandboxed processes.
    public func createSanitizedEnvironment(sandboxPath: String) -> [String: String] {
        var env: [String: String] = [:]

        // Safe baseline PATH
        env["PATH"] = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
        env["HOME"] = sandboxPath
        env["TMPDIR"] = "\(sandboxPath)/tmp"
        env["NODE_ENV"] = "development"
        env["LUMI_SANDBOX_ISOLATION"] = "STRICT_ZERO_TRUST"

        // Filter host process environment
        for (key, value) in ProcessInfo.processInfo.environment {
            if sensitiveKeysBlacklist.contains(key) {
                continue
            }
            if key.contains("KEY") || key.contains("SECRET") || key.contains("TOKEN") || key.contains("PASS") {
                continue
            }
            if ["USER", "LOGNAME", "SHELL", "LANG", "LC_ALL"].contains(key) {
                env[key] = value
            }
        }

        return env
    }
}
