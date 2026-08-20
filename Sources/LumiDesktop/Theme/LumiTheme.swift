import SwiftUI
import AppKit

/// Defines the Apple-inspired visual design language, material vibrancy, and glassmorphism tokens for LumiDesktop.
public enum LumiTheme {
    // MARK: - Color Palette
    
    public static let bgPrimaryDark = Color(red: 0.09, green: 0.09, blue: 0.10)       // #17171a
    public static let bgSecondaryDark = Color(red: 0.12, green: 0.12, blue: 0.13)     // #1f1f21
    public static let bgSidebarDark = Color(red: 0.07, green: 0.07, blue: 0.08)       // #121214
    public static let bgCardDark = Color(red: 0.14, green: 0.14, blue: 0.16)          // #242429
    public static let bgInputDark = Color(red: 0.13, green: 0.13, blue: 0.15)         // #212126
    public static let bgHoverDark = Color(red: 0.18, green: 0.18, blue: 0.20)         // #2e2e33
    public static let borderDark = Color(white: 0.24).opacity(0.4)
    
    public static let bgPrimaryLight = Color(red: 0.98, green: 0.98, blue: 0.99)
    public static let bgSecondaryLight = Color(red: 0.95, green: 0.95, blue: 0.96)
    public static let bgSidebarLight = Color(red: 0.93, green: 0.93, blue: 0.95)
    public static let bgCardLight = Color(white: 1.0)
    public static let bgInputLight = Color(white: 0.94)
    public static let bgHoverLight = Color(white: 0.90)
    public static let borderLight = Color(white: 0.85)

    // Accents
    public static let chatGptGreen = Color(red: 0.063, green: 0.639, blue: 0.498)     // #10A37F
    public static let claudeCoral = Color(red: 0.85, green: 0.45, blue: 0.35)         // #D97359
    public static let codexTeal = Color(red: 0.05, green: 0.72, blue: 0.65)           // #0DB8A6
    public static let lumiElectric = Color(red: 0.0, green: 0.824, blue: 0.706)       // #00D2B4
    public static let lumiIndigo = Color(red: 0.388, green: 0.400, blue: 0.945)       // #6366F1
    public static let lumiPurple = Color(red: 0.612, green: 0.153, blue: 0.690)       // #9C27B0
    public static let lumiAmber = Color(red: 0.961, green: 0.620, blue: 0.043)        // #F59E0B
    public static let lumiRuby = Color(red: 0.937, green: 0.267, blue: 0.380)         // #EF4460
    public static let lumiCyan = Color(red: 0.08, green: 0.65, blue: 0.92)           // #14A6EB

    // MARK: - Dynamic Adaptations
    
    public static func bgPrimary(for scheme: ColorScheme) -> Color {
        scheme == .dark ? bgPrimaryDark : bgPrimaryLight
    }
    
    public static func bgSidebar(for scheme: ColorScheme) -> Color {
        scheme == .dark ? bgSidebarDark : bgSidebarLight
    }
    
    public static func bgCard(for scheme: ColorScheme) -> Color {
        scheme == .dark ? bgCardDark : bgCardLight
    }
    
    public static func bgInput(for scheme: ColorScheme) -> Color {
        scheme == .dark ? bgInputDark : bgInputLight
    }
    
    public static func border(for scheme: ColorScheme) -> Color {
        scheme == .dark ? borderDark : borderLight
    }
    
    public static func textPrimary(for scheme: ColorScheme) -> Color {
        scheme == .dark ? Color(white: 0.96) : Color(white: 0.10)
    }
    
    public static func textSecondary(for scheme: ColorScheme) -> Color {
        scheme == .dark ? Color(white: 0.68) : Color(white: 0.42)
    }
    
    public static func textTertiary(for scheme: ColorScheme) -> Color {
        scheme == .dark ? Color(white: 0.42) : Color(white: 0.58)
    }

    // MARK: - Specular Rim & Chamfer Lighting Gradients
    
    public static func specularBorderGradient(for scheme: ColorScheme, isHovered: Bool = false, accentColor: Color? = nil) -> LinearGradient {
        if isHovered, let accent = accentColor {
            return LinearGradient(
                colors: [
                    accent.opacity(scheme == .dark ? 0.75 : 0.65),
                    Color.white.opacity(scheme == .dark ? 0.25 : 0.40),
                    accent.opacity(scheme == .dark ? 0.20 : 0.15)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
        } else if isHovered {
            return LinearGradient(
                colors: [
                    chatGptGreen.opacity(0.65),
                    lumiElectric.opacity(0.35),
                    Color.white.opacity(scheme == .dark ? 0.15 : 0.30)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
        }
        
        if scheme == .dark {
            return LinearGradient(
                colors: [
                    Color.white.opacity(0.22),
                    Color.white.opacity(0.08),
                    Color.white.opacity(0.02),
                    Color.white.opacity(0.05)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
        } else {
            return LinearGradient(
                colors: [
                    Color.white.opacity(0.85),
                    Color.white.opacity(0.40),
                    Color.black.opacity(0.06),
                    Color.black.opacity(0.03)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
        }
    }

    // MARK: - Corner Radii & Spacing
    
    public static let pillRadius: CGFloat = 24
    public static let dockRadius: CGFloat = 16
    public static let cardRadius: CGFloat = 14
    public static let bubbleRadius: CGFloat = 12
    public static let buttonRadius: CGFloat = 8
    public static let badgeRadius: CGFloat = 6

    // MARK: - Spring Animations
    
    public static let smoothSpring = Animation.spring(response: 0.32, dampingFraction: 0.82)
    public static let quickSpring = Animation.spring(response: 0.22, dampingFraction: 0.85)
    public static let bouncySpring = Animation.spring(response: 0.38, dampingFraction: 0.70)
}

// MARK: - Native AppKit NSVisualEffectView Wrapper

public struct VisualEffectBlur: NSViewRepresentable {
    public var material: NSVisualEffectView.Material
    public var blendingMode: NSVisualEffectView.BlendingMode
    public var state: NSVisualEffectView.State

    public init(
        material: NSVisualEffectView.Material = .sidebar,
        blendingMode: NSVisualEffectView.BlendingMode = .behindWindow,
        state: NSVisualEffectView.State = .active
    ) {
        self.material = material
        self.blendingMode = blendingMode
        self.state = state
    }

    public func makeNSView(context: Context) -> NSVisualEffectView {
        let view = NSVisualEffectView()
        view.material = material
        view.blendingMode = blendingMode
        view.state = state
        return view
    }

    public func updateNSView(_ nsView: NSVisualEffectView, context: Context) {
        nsView.material = material
        nsView.blendingMode = blendingMode
        nsView.state = state
    }
}

// MARK: - Apple Glass Modifiers

/// Conventional Apple-style Glass Pill Modifier (Capsules, Floating controls, Search, Chips)
public struct AppleGlassPillModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    var isHovered: Bool = false
    var isFocused: Bool = false
    var accentColor: Color? = nil
    
    public func body(content: Content) -> some View {
        content
            .background(
                Capsule()
                    .fill(.ultraThinMaterial)
                    .overlay(
                        // Inner ambient top reflection
                        Capsule()
                            .fill(
                                LinearGradient(
                                    colors: [
                                        Color.white.opacity(colorScheme == .dark ? (isHovered ? 0.12 : 0.06) : 0.25),
                                        Color.clear
                                    ],
                                    startPoint: .top,
                                    endPoint: .center
                                )
                            )
                    )
            )
            .overlay(
                Capsule()
                    .stroke(
                        LumiTheme.specularBorderGradient(for: colorScheme, isHovered: isHovered || isFocused, accentColor: accentColor),
                        lineWidth: (isHovered || isFocused) ? 1.2 : 0.75
                    )
            )
            // Layered Dual-Stage Depth Shadow
            .shadow(
                color: Color.black.opacity(colorScheme == .dark ? (isHovered ? 0.35 : 0.20) : (isHovered ? 0.10 : 0.05)),
                radius: isHovered ? 16 : 8,
                x: 0,
                y: isHovered ? 6 : 3
            )
            .shadow(
                color: Color.black.opacity(colorScheme == .dark ? 0.15 : 0.04),
                radius: 2,
                x: 0,
                y: 1
            )
    }
}

/// Conventional Apple-style Glass Card Modifier (Cards, Popouts, Code blocks, Tool cards)
public struct AppleGlassCardModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    var cornerRadius: CGFloat = LumiTheme.cardRadius
    var isHovered: Bool = false
    var isPressed: Bool = false
    var accentColor: Color? = nil

    public func body(content: Content) -> some View {
        content
            .background(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .fill(.thinMaterial)
                    .overlay(
                        // Specular top highlight sheen
                        RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                            .fill(
                                LinearGradient(
                                    colors: [
                                        Color.white.opacity(colorScheme == .dark ? (isHovered ? 0.10 : 0.05) : 0.20),
                                        Color.clear
                                    ],
                                    startPoint: .top,
                                    endPoint: .center
                                )
                            )
                    )
            )
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .stroke(
                        LumiTheme.specularBorderGradient(for: colorScheme, isHovered: isHovered, accentColor: accentColor),
                        lineWidth: isHovered ? 1.0 : 0.65
                    )
            )
            // Layered Depth Shadows
            .shadow(
                color: Color.black.opacity(colorScheme == .dark ? (isHovered ? 0.30 : 0.16) : (isHovered ? 0.08 : 0.03)),
                radius: isHovered ? 18 : 8,
                x: 0,
                y: isHovered ? 8 : 3
            )
            .shadow(
                color: Color.black.opacity(colorScheme == .dark ? 0.12 : 0.02),
                radius: 2,
                x: 0,
                y: 1
            )
    }
}

/// Conventional Apple-style Glass Dock Modifier (Chat Input Dock, Floating Quick Bar)
public struct AppleGlassDockModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    var cornerRadius: CGFloat = LumiTheme.dockRadius
    var isHovered: Bool = false
    var isFocused: Bool = false
    var accentColor: Color? = nil

    public func body(content: Content) -> some View {
        content
            .background(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .fill(.ultraThinMaterial)
                    .overlay(
                        // Ambient top glass sheen
                        RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                            .fill(
                                LinearGradient(
                                    colors: [
                                        Color.white.opacity(colorScheme == .dark ? 0.09 : 0.25),
                                        Color.white.opacity(colorScheme == .dark ? 0.02 : 0.05),
                                        Color.clear
                                    ],
                                    startPoint: .top,
                                    endPoint: .bottom
                                )
                            )
                    )
            )
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .stroke(
                        LumiTheme.specularBorderGradient(for: colorScheme, isHovered: isHovered || isFocused, accentColor: accentColor),
                        lineWidth: (isHovered || isFocused) ? 1.2 : 0.8
                    )
            )
            // Deep Ambient Shadow & Key Contact Shadow
            .shadow(
                color: Color.black.opacity(colorScheme == .dark ? 0.38 : 0.12),
                radius: 24,
                x: 0,
                y: 10
            )
            .shadow(
                color: Color.black.opacity(colorScheme == .dark ? 0.20 : 0.05),
                radius: 4,
                x: 0,
                y: 2
            )
    }
}

/// Conventional Apple-style Glass Modal / Sheet Modifier
public struct AppleGlassModalModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    var cornerRadius: CGFloat = 18

    public func body(content: Content) -> some View {
        content
            .background(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .fill(.regularMaterial)
                    .overlay(
                        RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                            .fill(
                                LinearGradient(
                                    colors: [
                                        Color.white.opacity(colorScheme == .dark ? 0.08 : 0.20),
                                        Color.clear
                                    ],
                                    startPoint: .top,
                                    endPoint: .center
                                )
                            )
                    )
            )
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .stroke(
                        LumiTheme.specularBorderGradient(for: colorScheme, isHovered: false),
                        lineWidth: 0.8
                    )
            )
            .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.50 : 0.20), radius: 32, x: 0, y: 16)
            .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.25 : 0.08), radius: 6, x: 0, y: 3)
    }
}

// MARK: - View Extensions

public extension View {
    func appleGlassPill(isHovered: Bool = false, isFocused: Bool = false, accentColor: Color? = nil) -> some View {
        self.modifier(AppleGlassPillModifier(isHovered: isHovered, isFocused: isFocused, accentColor: accentColor))
    }

    func appleGlassCard(cornerRadius: CGFloat = LumiTheme.cardRadius, isHovered: Bool = false, isPressed: Bool = false, accentColor: Color? = nil) -> some View {
        self.modifier(AppleGlassCardModifier(cornerRadius: cornerRadius, isHovered: isHovered, isPressed: isPressed, accentColor: accentColor))
    }

    func appleGlassDock(cornerRadius: CGFloat = LumiTheme.dockRadius, isHovered: Bool = false, isFocused: Bool = false, accentColor: Color? = nil) -> some View {
        self.modifier(AppleGlassDockModifier(cornerRadius: cornerRadius, isHovered: isHovered, isFocused: isFocused, accentColor: accentColor))
    }

    func appleGlassModal(cornerRadius: CGFloat = 18) -> some View {
        self.modifier(AppleGlassModalModifier(cornerRadius: cornerRadius))
    }

    // Backwards compatibility aliases
    func glassPillStyle(isHovered: Bool = false) -> some View {
        self.modifier(AppleGlassPillModifier(isHovered: isHovered))
    }

    func glassCardStyle(cornerRadius: CGFloat = 12, isHovered: Bool = false) -> some View {
        self.modifier(AppleGlassCardModifier(cornerRadius: cornerRadius, isHovered: isHovered))
    }
}

public extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3:
            (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6:
            (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8:
            (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default:
            (a, r, g, b) = (255, 0, 0, 0)
        }
        self.init(.sRGB, red: Double(r) / 255, green: Double(g) / 255, blue: Double(b) / 255, opacity: Double(a) / 255)
    }
}


