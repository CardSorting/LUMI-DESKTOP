import SwiftUI

/// Renders an individual chat history row in the sidebar with hover action menu.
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
                if session.isPinned {
                    Image(systemName: "pin.fill")
                        .font(.system(size: 9))
                        .foregroundColor(LumiTheme.lumiAmber)
                }

                Text(session.title)
                    .font(.system(size: 13, weight: isSelected ? .semibold : .regular))
                    .foregroundColor(isSelected ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textSecondary(for: colorScheme))
                    .lineLimit(1)

                Spacer()

                if isHovered || isSelected {
                    Menu {
                        Button(action: onRename) {
                            Label("Rename", systemImage: "pencil")
                        }
                        Button(action: onPinToggle) {
                            Label(session.isPinned ? "Unpin" : "Pin to Top", systemImage: session.isPinned ? "pin.slash" : "pin")
                        }
                        Button(action: onFork) {
                            Label("Duplicate / Branch", systemImage: "arrow.triangle.branch")
                        }
                        Divider()
                        Button(role: .destructive, action: onDelete) {
                            Label("Delete Chat", systemImage: "trash")
                        }
                    } label: {
                        Image(systemName: "ellipsis")
                            .font(.system(size: 11, weight: .bold))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .frame(width: 20, height: 20)
                            .background(
                                Circle().fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06))
                            )
                    }
                    .menuStyle(.borderlessButton)
                    .fixedSize()
                }
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 7)
            .background(
                RoundedRectangle(cornerRadius: 8, style: .continuous)
                    .fill(
                        isSelected
                            ? (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06))
                            : (isHovered ? (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)) : Color.clear)
                    )
            )
        }
        .buttonStyle(.plain)
        .onHover { isHovered = $0 }
    }
}
