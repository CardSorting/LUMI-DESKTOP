import SwiftUI
import CoreImage.CIFilterBuiltins

/// Generates a live QR code and Bonjour local WiFi link for instant testing on physical iPhones and iPads.
public struct LanQrCodeView: View {
    let urlString: String
    @Environment(\.colorScheme) private var colorScheme
    @State private var isCopied: Bool = false

    public var body: some View {
        VStack(spacing: 16) {
            Image(systemName: "iphone.radiowaves.left.and.right")
                .font(.system(size: 36))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("Test on Your Physical iPhone")
                .font(.system(size: 16, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("Scan the QR code below with your phone's Camera app to interact with the live running software on your local WiFi.")
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .multilineTextAlignment(.center)
                .frame(maxWidth: 320)

            // Generated QR Code
            if let qrImage = generateQRCode(from: urlString) {
                Image(nsImage: qrImage)
                    .interpolation(.none)
                    .resizable()
                    .scaledToFit()
                    .frame(width: 180, height: 180)
                    .padding(12)
                    .background(Color.white)
                    .cornerRadius(12)
                    .shadow(color: Color.black.opacity(0.15), radius: 10, x: 0, y: 4)
            }

            // Local URL & Copy Button
            HStack(spacing: 8) {
                Text(urlString)
                    .font(.system(size: 12, design: .monospaced))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Button(action: copyUrl) {
                    HStack(spacing: 4) {
                        Image(systemName: isCopied ? "checkmark" : "doc.on.doc")
                        Text(isCopied ? "Copied" : "Copy")
                    }
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(isCopied ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05)))
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 6)
            .background(
                RoundedRectangle(cornerRadius: 8)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
            )
        }
        .padding(24)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(colorScheme == .dark ? Color(red: 0.10, green: 0.10, blue: 0.12) : Color.white)
    }

    private func copyUrl() {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(urlString, forType: .string)

        withAnimation(LumiTheme.quickSpring) { isCopied = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
            withAnimation(LumiTheme.quickSpring) { isCopied = false }
        }
    }

    private func generateQRCode(from string: String) -> NSImage? {
        let context = CIContext()
        let filter = CIFilter.qrCodeGenerator()
        filter.message = Data(string.utf8)

        if let outputImage = filter.outputImage {
            let transform = CGAffineTransform(scaleX: 10, y: 10)
            let scaledImage = outputImage.transformed(by: transform)

            if let cgImage = context.createCGImage(scaledImage, from: scaledImage.extent) {
                return NSImage(cgImage: cgImage, size: NSSize(width: scaledImage.extent.width, height: scaledImage.extent.height))
            }
        }
        return nil
    }
}
