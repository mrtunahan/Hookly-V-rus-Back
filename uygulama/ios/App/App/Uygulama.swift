import AuthenticationServices
import Capacitor
import UIKit

// The page of the game over the whole screen: no status bar, and a swipe from the edge belongs to the game first.
class OyunEkrani: CAPBridgeViewController {
    override var prefersStatusBarHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }

    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(GirisPlugin())
    }
}

// Signing in with Google or Apple. Google refuses windows inside an app, so the system opens one of its own. It closes by itself as soon as
// the website sends the player to germgang://, and that address goes back to uygulama/baglan.js. An empty answer means: the player closed it.
@objc(GirisPlugin)
public class GirisPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "GirisPlugin"
    public let jsName = "Giris"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "ac", returnType: CAPPluginReturnPromise)
    ]
    private var session: ASWebAuthenticationSession?
    private let place = GirisYeri()

    @objc func ac(_ call: CAPPluginCall) {
        guard let text = call.getString("url"), let url = URL(string: text), url.scheme == "https", let scheme = call.getString("sema") else {
            call.reject("adres eksik")
            return
        }
        DispatchQueue.main.async {
            self.session?.cancel()
            let session = ASWebAuthenticationSession(url: url, callbackURLScheme: scheme) { [weak self] back, error in
                self?.session = nil
                if let back = back {
                    call.resolve(["url": back.absoluteString])
                } else if let error = error as? ASWebAuthenticationSessionError, error.code == .canceledLogin {
                    call.resolve([:])
                } else {
                    call.reject(error?.localizedDescription ?? "giriş penceresi açılmadı")
                }
            }
            self.place.window = self.bridge?.viewController?.view.window
            session.presentationContextProvider = self.place
            self.session = session
            if !session.start() {
                self.session = nil
                call.reject("giriş penceresi açılmadı")
            }
        }
    }
}

// Over which window the system lays its own.
private class GirisYeri: NSObject, ASWebAuthenticationPresentationContextProviding {
    weak var window: UIWindow?

    func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor {
        return window ?? ASPresentationAnchor()
    }
}
