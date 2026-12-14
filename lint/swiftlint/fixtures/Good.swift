import SwiftUI

struct Good: View {
    var body: some View {
        VStack(spacing: Theme.Spacing.md) {
            Text("Hello")
                .font(Theme.Typography.body)
                .foregroundStyle(Theme.Color.textPrimary)
                .padding(Theme.Spacing.lg)
                .padding(.horizontal, Theme.Spacing.sm)
                .padding(0)
                .background(Theme.Color.surface)
                .clipShape(RoundedRectangle(cornerRadius: Theme.Radius.md))
                .animation(Theme.Motion.standard, value: 1)
            Button("Go") { Theme.Haptics.tap() }
                .buttonStyle(DSButtonStyle())
                .frame(width: 44, height: 44)
            SkeletonView()
            Text("Plain copy. No emoji.")
            // Color(red: 1, green: 0, blue: 0) in a comment
        }
    }
}
