import SwiftUI

/// Bespoke agency-quality User Profile Card with status indicators, engine sync badge, and tactile settings access.
public struct UserProfileCard: View {
    @ObservedObject var authService: CodexAuthService
    @ObservedObject private var syncService = NpmEngineSyncService.shared
    let onOpenSettings: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false

    public var body: some View {
        Button(action: onOpenSettings) {
            HStack(spacing: 9) {
                avatarView
                userInfoView
                Spacer()
                gearIcon
            }
            .padding(.horizontal, 9)
            .padding(.vertical, 6.5)
            .background(cardBackground)
            .overlay(cardBorder)
        }
        .buttonStyle(.plain)
        .onHover { isHovered = $0 }
        .padding(.horizontal, 8)
        .padding(.vertical, 6)
    }

    private var avatarView: some View {
        ZStack(alignment: .bottomTrailing) {
            Circle()
                .fill(
                    LinearGradient(
                        colors: [LumiTheme.chatGptGreen, LumiTheme.lumiIndigo],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    )
                )
                .frame(width: 28, height: 28)
                .overlay(
                    Text(String(authService.profile.name.prefix(1)))
                        .font(.system(size: 12, weight: .bold))
                        .foregroundColor(.white)
                )

            Circle()
                .fill(LumiTheme.chatGptGreen)
                .frame(width: 7, height: 7)
                .overlay(Circle().stroke(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.11) : Color.white, lineWidth: 1.5))
        }
    }

    private var userInfoView: some View {
        VStack(alignment: .leading, spacing: 1.5) {
            HStack(spacing: 4) {
                Text(authService.profile.name)
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                if authService.profile.isAuthenticated {
                    Image(systemName: "checkmark.seal.fill")
                        .font(.system(size: 9))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
            }

            HStack(spacing: 4) {
                Text(authService.profile.planType)
                    .font(.system(size: 9.5, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                Text("·")
                    .font(.system(size: 9.5))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Text("v\(syncService.installedVersion)")
                    .font(.system(size: 9, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
        }
    }

    private var gearIcon: some View {
        Image(systemName: "gearshape.fill")
            .font(.system(size: 11))
            .foregroundColor(isHovered ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
    }

    private var cardBackground: some View {
        let darkColor = isHovered ? Color.white.opacity(0.06) : Color.white.opacity(0.02)
        let lightColor = isHovered ? Color.black.opacity(0.04) : Color.black.opacity(0.015)
        return RoundedRectangle(cornerRadius: 8, style: .continuous)
            .fill(colorScheme == .dark ? darkColor : lightColor)
    }

    private var cardBorder: some View {
        let strokeColor: Color
        if isHovered {
            strokeColor = LumiTheme.chatGptGreen.opacity(0.3)
        } else if colorScheme == .dark {
            strokeColor = Color.white.opacity(0.06)
        } else {
            strokeColor = Color.black.opacity(0.04)
        }
        return RoundedRectangle(cornerRadius: 8, style: .continuous)
            .stroke(strokeColor, lineWidth: 0.6)
    }
}
