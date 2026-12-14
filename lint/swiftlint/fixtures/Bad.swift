import SwiftUI
import UIKit

struct Bad: View {
    var body: some View {
        VStack(spacing: 12) {                                   // no_raw_spacing
            Text("Hello").foregroundColor(Color(red: 1, green: 0, blue: 0)) // no_raw_color
            Text("Hi").foregroundStyle(.red)                    // no_raw_color (system hue)
            Text("Sized").font(.system(size: 17))               // no_raw_type
            Text("Bold").fontWeight(.bold)                      // no_raw_type
            Text("Pad").padding(16)                             // no_raw_spacing
            Text("Edge").padding(.horizontal, 8)                // no_raw_spacing
            Text("Round").cornerRadius(8)                       // no_raw_radius
            Text("Fill").background(Primitive.blue500)          // no_primitive_import
            Text("Anim").animation(.easeInOut(duration: 0.3), value: 1) // no_raw_motion
            Text("Spring").animation(.spring(response: 0.4), value: 1)  // no_raw_motion
            Text("Tap").onTapGesture { }                        // pressable_from_ds
            Text("Bounce").animation(.bouncy, value: 1)         // no_default_spring
            Button("x") { }.frame(width: 30, height: 30)        // touch_target
            ProgressView()                                      // no_bare_spinner
            Text("Party 🎉")                                    // no_emoji_in_ui
            Text("Fast — simple")                               // no_em_dash_in_copy
            Text("Hap").onAppear { UIImpactFeedbackGenerator(style: .light).impactOccurred() } // no_direct_haptics
        }
    }
}

let c = #colorLiteral(red: 1, green: 0, blue: 0, alpha: 1)      // no_raw_color
let r = RoundedRectangle(cornerRadius: 12)                      // no_raw_radius
// Color(red: 1, green: 0, blue: 0) in a comment must not be flagged
