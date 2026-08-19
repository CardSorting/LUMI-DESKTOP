import SwiftUI

/// Defines the ChatGPT-inspired visual design language and theme tokens for LumiDesktop.
public enum LumiTheme {
    // MARK: - Color Palette
    
    public static let bgPrimaryDark = Color(red: 0.10, green: 0.10, blue: 0.11)       // #1a1a1c
    public static let bgSecondaryDark = Color(red: 0.13, green: 0.13, blue: 0.14)     // #212124
    public static let bgSidebarDark = Color(red: 0.08, green: 0.08, blue: 0.09)       // #141417
    public static let bgCardDark = Color(red: 0.16, green: 0.16, blue: 0.18)          // #29292e
    public static let bgInputDark = Color(red: 0.15, green: 0.15, blue: 0.17)         // #26262b
    public static let bgHoverDark = Color(red: 0.20, green: 0.20, blue: 0.22)         // #333338
    public static let borderDark = Color(white: 0.24).opacity(0.5)
    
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
        scheme == .dark ? Color(white: 0.95) : Color(white: 0.12)
    }
    
    public static func textSecondary(for scheme: ColorScheme) -> Color {
        scheme == .dark ? Color(white: 0.65) : Color(white: 0.45)
    }
    
    public static func textTertiary(for scheme: ColorScheme) -> Color {
        scheme == .dark ? Color(white: 0.40) : Color(white: 0.60)
    }

    // MARK: - Corner Radii & Spacing
    
    public static let pillRadius: CGFloat = 24
    public static let cardRadius: CGFloat = 16
    public static let bubbleRadius: CGFloat = 14
    public static let buttonRadius: CGFloat = 10
    public static let badgeRadius: CGFloat = 6

    // MARK: - Spring Animations
    
    public static let smoothSpring = Animation.spring(response: 0.32, dampingFraction: 0.82)
    public static let quickSpring = Animation.spring(response: 0.22, dampingFraction: 0.85)
    public static let bouncySpring = Animation.spring(response: 0.38, dampingFraction: 0.70)
}

// MARK: - View Modifiers

public struct GlassPillModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    var isHovered: Bool = false
    
    public func body(content: Content) -> some View {
        content
            .background(
                RoundedRectangle(cornerRadius: LumiTheme.pillRadius, style: .continuous)
                    .fill(colorScheme == .dark
                          ? Color(white: 0.16).opacity(isHovered ? 0.90 : 0.75)
                          : Color(white: 0.98).opacity(isHovered ? 0.95 : 0.85))
            )
            .overlay(
                RoundedRectangle(cornerRadius: LumiTheme.pillRadius, style: .continuous)
                    .stroke(
                        LinearGradient(
                            colors: isHovered
                                ? [LumiTheme.chatGptGreen.opacity(0.6), LumiTheme.lumiElectric.opacity(0.3)]
                                : [LumiTheme.border(for: colorScheme), LumiTheme.border(for: colorScheme).opacity(0.3)],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        ),
                        lineWidth: isHovered ? 1.2 : 0.8
                    )
            )
            .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.28 : 0.08), radius: isHovered ? 8 : 4, x: 0, y: isHovered ? 4 : 2)
    }
}

public struct GlassCardModifier: ViewModifier {
    @Environment(\.colorScheme) private var colorScheme
    var cornerRadius: CGFloat = 12
    var isHovered: Bool = false

    public func body(content: Content) -> some View {
        content
            .background(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .fill(colorScheme == .dark
                          ? Color(red: 0.14, green: 0.14, blue: 0.16).opacity(isHovered ? 0.95 : 0.80)
                          : Color.white.opacity(isHovered ? 1.0 : 0.85))
            )
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .stroke(
                        isHovered
                            ? LumiTheme.chatGptGreen.opacity(0.4)
                            : LumiTheme.border(for: colorScheme),
                        lineWidth: isHovered ? 1.0 : 0.6
                    )
            )
            .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.20 : 0.05), radius: isHovered ? 10 : 4, x: 0, y: isHovered ? 4 : 2)
    }
}

public extension View {
    func glassPillStyle(isHovered: Bool = false) -> some View {
        self.modifier(GlassPillModifier(isHovered: isHovered))
    }

    func glassCardStyle(cornerRadius: CGFloat = 12, isHovered: Bool = false) -> some View {
        self.modifier(GlassCardModifier(cornerRadius: cornerRadius, isHovered: isHovered))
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

