import SwiftUI
import UIKit

enum Primitive { static let blue500 = Color(red: 0.1, green: 0.2, blue: 0.9) }

enum Theme {
    enum Spacing { static let md: CGFloat = 12 }
    enum Radius { static let md: CGFloat = 8 }
    enum Motion {
        static let standard = Animation.easeInOut(duration: 0.25)
        static let pop = Animation.bouncy
    }
    enum Haptics { static func tap() { UIImpactFeedbackGenerator(style: .light).impactOccurred() } }
    static let body = Font.system(size: 17)
    static let pad = EdgeInsets().padding(16)
}
