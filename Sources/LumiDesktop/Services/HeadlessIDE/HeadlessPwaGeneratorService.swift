import Foundation

/// Progressive Web App (PWA) & Offline Service Worker Generator.
public final class HeadlessPwaGeneratorService: Sendable {
    public static let shared = HeadlessPwaGeneratorService()

    private init() {}

    /// Generates standard PWA manifest.json content.
    public func generateManifestJson(appName: String, slug: String) -> String {
        return """
        {
          "name": "\(appName)",
          "short_name": "\(slug)",
          "start_url": "/",
          "display": "standalone",
          "background_color": "#090d16",
          "theme_color": "#10a37f",
          "icons": [
            {
              "src": "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='25' fill='%2310a37f'/><text x='50' y='65' font-size='45' font-weight='bold' fill='white' text-anchor='middle'>⚡</text></svg>",
              "sizes": "192x192 512x512",
              "type": "image/svg+xml"
            }
          ]
        }
        """
    }

    /// Generates offline caching service worker sw.js content.
    public func generateServiceWorkerScript() -> String {
        return """
        const CACHE_NAME = 'lumi-pwa-cache-v1';
        self.addEventListener('install', (e) => {
            e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(['/'])));
        });
        self.addEventListener('fetch', (e) => {
            e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
        });
        """
    }
}
