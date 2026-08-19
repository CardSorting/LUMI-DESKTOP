import SwiftUI

/// User profile and status card situated at the bottom of the sidebar.
public struct UserProfileCard: View {
    @ObservedObject var authService: CodexAuthService
    let onOpenSettings: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false

    public var body: some View {
        Button(action: onOpenSettings) {
            HStack(spacing: 10) {
                // Avatar Circle
                Circle()
                    .fill(
                        LinearGradient(
                            colors: [LumiTheme.chatGptGreen, LumiTheme.lumiIndigo],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(width: 32, height: 32)
                    .overlay(
                        Text(String(authService.profile.name.prefix(1)))
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(.white)
                    )

                // Name & Plan
                VStack(alignment: .leading, spacing: 2) {
                    HStack(spacing: 4) {
                        Text(authService.profile.name)
                            .font(.system(size: 13, weight: .semibold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            .lineLimit(1)

                        if authService.profile.isAuthenticated {
                            Image(systemName: "checkmark.seal.fill")
                                .font(.system(size: 10))
                                .foregroundColor(LumiTheme.chatGptGreen)
                        }
                    }

                    Text(authService.profile.planType)
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }

                Spacer()

                Image(systemName: "gearshape")
                    .font(.system(size: 13))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 8)
            .background(
                RoundedRectangle(cornerRadius: 8, style: .continuous)
                    .fill(isHovered ? (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)) : Color.clear)
            )
        }
        .buttonStyle(.plain)
        .onHover { isHovered = $0 }
        .padding(10)
    }
}
