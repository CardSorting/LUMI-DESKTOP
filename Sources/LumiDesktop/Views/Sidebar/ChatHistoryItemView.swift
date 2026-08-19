import SwiftUI

/// Bespoke agency-quality chat history row with tactile hover transitions, status indicators, and contextual actions.
public struct ChatHistoryItemView: View {
    let session: Session
    let isSelected: Bool
    let onSelect: () -> Void
    let onRename: () -> Void
    let onPinToggle: () -> Void
    let onDelete: () -> Void
    let onFork: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false

    public var body: some View {
        Button(action: onSelect) {
            HStack(spacing: 8) {
                statusIcon
                titleText
                Spacer()
                if isHovered || isSelected {
                    actionsMenu
                }
            }
            .padding(.horizontal, 9)
            .padding(.vertical, 5.5)
            .background(rowBackground)
            .overlay(rowBorder)
        }
        .buttonStyle(.plain)
        .onHover { isHovered = $0 }
    }

    private var statusIcon: some View {
        Group {
            if session.isPinned {
                Image(systemName: "pin.fill")
                    .font(.system(size: 8.5))
                    .foregroundColor(LumiTheme.lumiAmber)
                    .frame(width: 14)
            } else {
                Image(systemName: "bubble.left")
                    .font(.system(size: 9.5))
                    .foregroundColor(isSelected ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
                    .frame(width: 14)
            }
        }
    }

    private var titleText: some View {
        Text(session.title)
            .font(.system(size: 12, weight: isSelected ? .semibold : .regular))
            .foregroundColor(isSelected ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textSecondary(for: colorScheme))
            .lineLimit(1)
    }

    private var actionsMenu: some View {
        Menu {
            Button(action: onRename) {
                Label("Rename Thread", systemImage: "pencil")
            }
            Button(action: onPinToggle) {
                Label(session.isPinned ? "Unpin Thread" : "Pin to Top", systemImage: session.isPinned ? "pin.slash" : "pin")
            }
            Button(action: onFork) {
                Label("Branch Conversation", systemImage: "arrow.triangle.branch")
            }
            Divider()
            Button(role: .destructive, action: onDelete) {
                Label("Delete Thread", systemImage: "trash")
            }
        } label: {
            Image(systemName: "ellipsis")
                .font(.system(size: 10, weight: .bold))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .frame(width: 18, height: 18)
                .background(
                    RoundedRectangle(cornerRadius: 4)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06))
                )
        }
        .menuStyle(.borderlessButton)
        .fixedSize()
    }

    private var rowBackground: some View {
        let darkBg = isSelected ? Color.white.opacity(0.08) : (isHovered ? Color.white.opacity(0.035) : Color.clear)
        let lightBg = isSelected ? Color.black.opacity(0.06) : (isHovered ? Color.black.opacity(0.025) : Color.clear)
        return RoundedRectangle(cornerRadius: 6, style: .continuous)
            .fill(colorScheme == .dark ? darkBg : lightBg)
    }

    private var rowBorder: some View {
        let strokeColor: Color
        if isSelected {
            strokeColor = colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06)
        } else {
            strokeColor = Color.clear
        }
        return RoundedRectangle(cornerRadius: 6, style: .continuous)
            .stroke(strokeColor, lineWidth: 0.5)
    }
}
