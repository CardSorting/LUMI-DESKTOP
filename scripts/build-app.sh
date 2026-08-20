#!/usr/bin/env bash
set -euo pipefail

# scripts/build-app.sh
# Compiles LumiDesktop with Swift 6 and produces a lightweight, native LUMI.app
# powered by the dynamic public NPM lumi-joy engine auto-sync architecture.

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$DIR"

echo "🔨 [1/3] Compiling LumiDesktop with Swift / SPM (Release)..."
swift build -c release

APP_NAME="LUMI.app"
APP_DIR="$DIR/build/$APP_NAME"
CONTENTS_DIR="$APP_DIR/Contents"
MACOS_DIR="$CONTENTS_DIR/MacOS"
RESOURCES_DIR="$CONTENTS_DIR/Resources"

echo "📦 [2/3] Assembling macOS Application Bundle..."
rm -rf "$APP_DIR"
mkdir -p "$MACOS_DIR" "$RESOURCES_DIR"

BIN_PATH="$(swift build -c release --show-bin-path)/LumiDesktop"
cp "$BIN_PATH" "$MACOS_DIR/LumiDesktop"
chmod +x "$MACOS_DIR/LumiDesktop"

# Create Info.plist
cat > "$CONTENTS_DIR/Info.plist" << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleExecutable</key>
    <string>LumiDesktop</string>
    <key>CFBundleIdentifier</key>
    <string>com.lumi.desktop</string>
    <key>CFBundleName</key>
    <string>LUMI</string>
    <key>CFBundleDisplayName</key>
    <string>LUMI AI Game Studio</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleShortVersionString</key>
    <string>1.0.0</string>
    <key>CFBundleVersion</key>
    <string>1</string>
    <key>LSMinimumSystemVersion</key>
    <string>14.0</string>
    <key>NSHighResolutionCapable</key>
    <true/>
    <key>NSSupportsAutomaticGraphicsSwitching</key>
    <true/>
    <key>NSAppTransportSecurity</key>
    <dict>
        <key>NSAllowsArbitraryLoads</key>
        <true/>
    </dict>
</dict>
</plist>
EOF

echo "✨ [3/3] Created ultra-lightweight $APP_NAME successfully at $APP_DIR"
echo "🌐 Engine: Automatically auto-syncs public lumi-joy from npm on launch."
echo "🚀 You can launch it with: open \"$APP_DIR\""
