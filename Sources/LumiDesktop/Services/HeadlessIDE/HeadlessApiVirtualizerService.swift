import Foundation

/// Headless Mock API & Service Worker Virtualizer simulating Stripe, OAuth, WebSockets, and cloud storage.
public final class HeadlessApiVirtualizerService: Sendable {
    public static let shared = HeadlessApiVirtualizerService()

    private init() {}

    /// Generates in-memory Service Worker interceptor for zero-key mock backend APIs.
    public func generateMockServiceWorkerScript() -> String {
        return """
        <script>
            // In-Memory Virtual API Interceptor (Stripe, Auth, Cloud Storage)
            window.__LUMI_VIRTUAL_API__ = {
                simulateStripeCheckout: function(amount) {
                    return new Promise((resolve) => {
                        setTimeout(() => {
                            resolve({ status: 'succeeded', transactionId: 'txn_' + Math.random().toString(36).substring(7), amount: amount });
                        }, 400);
                    });
                },
                simulateOAuthLogin: function(provider = 'google') {
                    return new Promise((resolve) => {
                        setTimeout(() => {
                            resolve({ token: 'jwt_' + Math.random().toString(36).substring(7), user: { name: 'Demo Architect', email: 'architect@lumi.ai' } });
                        }, 300);
                    });
                }
            };
        </script>
        """
    }
}
