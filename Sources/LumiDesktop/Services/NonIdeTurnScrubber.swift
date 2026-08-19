import Foundation

/// Scrubs raw code blocks, file dumps, and compiler logs in Non-IDE mode, transmuting them into clean conversational milestones.
public enum NonIdeTurnScrubber {
    public static func scrubTurnContent(_ rawText: String) -> String {
        var text = rawText

        // If rawText contains large code blocks (```...```), replace them with a concise product milestone
        let pattern = "```[a-zA-Z]*\\n[\\s\\S]*?```"
        if let regex = try? NSRegularExpression(pattern: pattern, options: []) {
            let matches = regex.matches(in: text, options: [], range: NSRange(location: 0, length: text.utf16.count))
            if !matches.isEmpty {
                // If the entire message is almost pure code, replace with human summary
                let codeLength = matches.reduce(0) { $0 + $1.range.length }
                if Double(codeLength) / Double(max(1, text.utf16.count)) > 0.4 {
                    text = regex.stringByReplacingMatches(
                        in: text,
                        options: [],
                        range: NSRange(location: 0, length: text.utf16.count),
                        withTemplate: "\n> ⚡ *[Synthesized Application Components & Reactive Logic into Sandbox]*\n"
                    )
                }
            }
        }

        // Clean ANSI escape sequences
        text = text.replacingOccurrences(of: "\\x1b\\[[0-9;]*[a-zA-Z]", with: "", options: .regularExpression)

        return text.trimmingCharacters(in: .whitespacesAndNewlines)
    }
}
