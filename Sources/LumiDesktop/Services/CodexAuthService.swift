import Foundation

public struct LumiAuthConfig: Codable {
    public var modelName: String?
    public var codexOAuth: CodexOAuthDetails?
    public var updatedAt: Double?

    public struct CodexOAuthDetails: Codable {
        public var type: String?
        public var email: String?
        public var accountId: String?
        public var expires: Double?
    }
}

public struct UserAuthProfile {
    public let isAuthenticated: Bool
    public let email: String
    public let name: String
    public let planType: String
    public let expiresDate: Date?
    public let activeModel: String

    public static let guest = UserAuthProfile(
        isAuthenticated: false,
        email: "Not signed in",
        name: "Guest User",
        planType: "Local Mode",
        expiresDate: nil,
        activeModel: "gpt-5.6-terra"
    )
}

/// Reads and monitors `~/.lumi/config.json` for OpenAI Codex OAuth authentication.
@MainActor
public final class CodexAuthService: ObservableObject {
    public static let shared = CodexAuthService()

    @Published public private(set) var profile: UserAuthProfile = .guest

    private init() {
        refreshStatus()
    }

    public func refreshStatus() {
        let configPath = NSString(string: "~/.lumi/config.json").expandingTildeInPath
        let url = URL(fileURLWithPath: configPath)

        guard FileManager.default.fileExists(atPath: configPath),
              let data = try? Data(contentsOf: url),
              let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
            self.profile = .guest
            return
        }

        let model = json["modelName"] as? String ?? "gpt-5.6-terra"
        var email = "Logged In User"
        let plan = "ChatGPT Plus"
        var expiresDate: Date? = nil
        var isAuthed = false

        if let codexOAuth = json["codexOAuth"] as? [String: Any] {
            if let em = codexOAuth["email"] as? String {
                email = em
                isAuthed = true
            }
            if let expMs = codexOAuth["expires"] as? Double {
                expiresDate = Date(timeIntervalSince1970: expMs / 1000.0)
            }
            let namePrefix = email.components(separatedBy: "@").first ?? "LUMI User"
            let formattedName = namePrefix.capitalized

            self.profile = UserAuthProfile(
                isAuthenticated: isAuthed,
                email: email,
                name: formattedName,
                planType: plan,
                expiresDate: expiresDate,
                activeModel: model
            )
        } else {
            self.profile = .guest
        }
    }

    /// Triggers OpenAI Codex PKCE OAuth login in the browser via the synced engine CLI.
    public func startBrowserLogin() {
        let engineLocation = LumiProcessRunner.shared.resolveEngineLocation()
        var args = engineLocation.entrypointArguments
        args.append("login")

        Task {
            _ = try? await LumiProcessRunner.shared.runLumiCommand(
                workingDirectory: engineLocation.workingDirectory,
                arguments: args
            )
            await MainActor.run {
                self.refreshStatus()
            }
        }
    }

    /// Signs out and removes cached OpenAI Codex credentials.
    public func logout() {
        let engineLocation = LumiProcessRunner.shared.resolveEngineLocation()
        var args = engineLocation.entrypointArguments
        args.append("logout")

        Task {
            _ = try? await LumiProcessRunner.shared.runLumiCommand(
                workingDirectory: engineLocation.workingDirectory,
                arguments: args
            )
            await MainActor.run {
                self.refreshStatus()
            }
        }
    }
}
