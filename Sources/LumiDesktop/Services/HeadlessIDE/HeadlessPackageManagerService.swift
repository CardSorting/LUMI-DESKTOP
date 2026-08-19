import Foundation

public struct CdnPackage: Identifiable, Hashable, Sendable {
    public let id: String
    public let name: String
    public let scriptTag: String
    public let description: String
}

/// Headless Package & Dependency Resolver automatically injecting CDN packages and runtime libraries.
public final class HeadlessPackageManagerService: Sendable {
    public static let shared = HeadlessPackageManagerService()

    private let libraryRegistry: [String: CdnPackage] = [
        "tailwind": CdnPackage(id: "tailwind", name: "Tailwind CSS", scriptTag: "<script src=\"https://cdn.tailwindcss.com\"></script>", description: "Utility-first CSS framework"),
        "chartjs": CdnPackage(id: "chartjs", name: "Chart.js", scriptTag: "<script src=\"https://cdn.jsdelivr.net/npm/chart.js\"></script>", description: "Interactive charting library"),
        "threejs": CdnPackage(id: "threejs", name: "Three.js", scriptTag: "<script src=\"https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js\"></script>", description: "3D WebGL engine"),
        "confetti": CdnPackage(id: "confetti", name: "Canvas Confetti", scriptTag: "<script src=\"https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js\"></script>", description: "Celebration particle engine"),
        "lucide": CdnPackage(id: "lucide", name: "Lucide Icons", scriptTag: "<script src=\"https://unpkg.com/lucide@latest\"></script>", description: "Modern iconography set"),
        "alpine": CdnPackage(id: "alpine", name: "Alpine.js", scriptTag: "<script defer src=\"https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js\"></script>", description: "Reactive micro-framework")
    ]

    private init() {}

    /// Automatically scans code requirements and resolves necessary CDN dependencies.
    public func resolveDependencies(for prompt: String, htmlContent: String) -> [CdnPackage] {
        var needed: [CdnPackage] = []
        let lower = (prompt + " " + htmlContent).lowercased()

        if lower.contains("chart") || lower.contains("analytics") || lower.contains("graph") {
            if let pkg = libraryRegistry["chartjs"], !htmlContent.contains("chart.js") {
                needed.append(pkg)
            }
        }
        if lower.contains("3d") || lower.contains("three") || lower.contains("webgl") {
            if let pkg = libraryRegistry["threejs"], !htmlContent.contains("three.min.js") {
                needed.append(pkg)
            }
        }
        if lower.contains("confetti") || lower.contains("celebrate") {
            if let pkg = libraryRegistry["confetti"], !htmlContent.contains("canvas-confetti") {
                needed.append(pkg)
            }
        }
        if lower.contains("icon") {
            if let pkg = libraryRegistry["lucide"], !htmlContent.contains("lucide") {
                needed.append(pkg)
            }
        }

        // Always ensure Tailwind is available unless already present
        if let tailwind = libraryRegistry["tailwind"], !htmlContent.contains("tailwindcss.com") {
            needed.insert(tailwind, at: 0)
        }

        return needed
    }

    /// Injects resolved dependencies into an HTML document's <head>.
    public func injectDependencies(into html: String, packages: [CdnPackage]) -> String {
        guard !packages.isEmpty else { return html }
        let tags = packages.map { $0.scriptTag }.joined(separator: "\n    ")

        if let headRange = html.range(of: "</head>") {
            var updated = html
            updated.insert(contentsOf: "\n    \(tags)\n", at: headRange.lowerBound)
            return updated
        } else {
            return "<head>\(tags)</head>\n" + html
        }
    }
}
