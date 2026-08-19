// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "LumiDesktop",
    platforms: [
        .macOS(.v14)
    ],
    products: [
        .executable(
            name: "LumiDesktop",
            targets: ["LumiDesktop"]
        )
    ],
    dependencies: [],
    targets: [
        .executableTarget(
            name: "LumiDesktop",
            dependencies: [],
            path: "Sources/LumiDesktop"
        )
    ]
)
