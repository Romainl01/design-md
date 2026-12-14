# Lint rules

What the linter checks, so `DESIGN.md` doesn't have to repeat it. `DESIGN.md` says why; the linter says where.

Every rule maps to a tell from `DESIGN.md`. Rule ids are the same on both stacks: ESLint `design-md/<id>`, SwiftLint `design_md_<id_with_underscores>`.

A rule may be disabled on one line only, with its reason: `// eslint-disable-next-line design-md/no-raw-color -- matches the camera's flash colour` (ESLint enforces the `-- reason`). SwiftLint can't enforce it; the convention is the same: `// swiftlint:disable:next design_md_no_raw_color - reason`.

Files inside the theme folder (`theme/` in RN, `Theme/` in Swift) are exempt from the token rules: that's where raw values live.

## Inconsistent: every value is a token

| Id | Catches | RN (ESLint) | Swift (SwiftLint) | Level |
| --- | --- | --- | --- | --- |
| `no-raw-color` | A colour written by hand | hex, `rgb()`, `hsl()`, named colours (except `transparent`) in any string literal used as a style value or a colour prop | `Color(red:`, `Color(hex:`, `#colorLiteral`, `UIColor(red:`, `Color(.sRGB`, system hues (`.red`, `.blue`…) as a style | error |
| `no-raw-spacing` | An off-system space | number literal (except `0`) in `padding*`, `margin*`, `gap`, `rowGap`, `columnGap` | `.padding(<number>)`, `.padding(.edge, <number>)`, `spacing: <number>` | error |
| `no-raw-radius` | An off-system corner | number literal in `borderRadius*` (except `0`) | `cornerRadius: <number>`, `.cornerRadius(<number>)` | error |
| `no-raw-type` | A text style made up on the spot | literal `fontSize`, `lineHeight`, `letterSpacing`, `fontWeight`, `fontFamily` | `.font(.system(size:`, `Font.custom(`, `.fontWeight(` | error |
| `no-primitive-import` | A component reaching past the roles to the raw palette | import of `theme/primitives` outside the theme folder | `Primitive.` outside `Theme/` | error |
| `no-raw-motion` | A duration or curve made up on the spot | number literal for `duration`, any `Easing.*` call, outside the theme folder | `.easeInOut(duration:`, `.easeOut(duration:`, `.linear(duration:`, `.spring(response:` with a number literal | error |
| `no-direct-haptics` | A haptic outside the shared vocabulary | import of `expo-haptics` or `react-native-haptic-feedback` outside the theme folder | `UIImpactFeedbackGenerator`, `UINotificationFeedbackGenerator`, `UISelectionFeedbackGenerator`, `.sensoryFeedback(` outside `Theme/` | error |

## Unresponsive: every touch gets an answer

| Id | Catches | RN (ESLint) | Swift (SwiftLint) | Level |
| --- | --- | --- | --- | --- |
| `pressable-from-ds` | A tap target without the shared press feedback | `Pressable`, `TouchableOpacity`, `TouchableHighlight`, `TouchableWithoutFeedback` imported from `react-native` outside the components folder | `.onTapGesture` (use a `Button` with the design system's `ButtonStyle`) | error (RN), warning (Swift) |
| `no-default-spring` | A bounce nobody asked for | `withSpring(x)` without a config, `.springify()`, `LayoutAnimation.Presets.spring` | `.bouncy`, `extraBounce:` outside `Theme/` | error |
| `animate-transform-opacity` | An animation that forces layout every frame | `width`, `height`, `top`, `left`, `right`, `bottom`, `margin*`, `padding*` returned from `useAnimatedStyle` | (not checked) | warning |

## Brittle: built for real data

| Id | Catches | RN (ESLint) | Swift (SwiftLint) | Level |
| --- | --- | --- | --- | --- |
| `image-reserves-size` | Content that jumps when an image loads | `<Image>` (react-native or expo-image) with no `width` + `height` or `aspectRatio` in its inline style or props (skipped when the style can't be resolved in the file) | (not checked) | warning |
| `input-declares-keyboard` | A field that opens the wrong keyboard | `<TextInput>` without `keyboardType` or `inputMode` | (not checked) | warning |
| `icon-button-label` | A button a screen reader can't name | a pressable whose children hold no text and that has no `accessibilityLabel` | (not checked) | warning |
| `touch-target` | A target smaller than a fingertip | a pressable with a literal `width` or `height` under 44 and no `hitSlop` | `.frame(width: <n>, height: <n>)` under 44 on a `Button` label line | warning |
| `no-bare-spinner` | A spinner where a skeleton should be | `ActivityIndicator` imported outside the components folder | `ProgressView()` with no arguments | warning |

## Slop: the fingerprints of AI

| Id | Catches | RN (ESLint) | Swift (SwiftLint) | Level |
| --- | --- | --- | --- | --- |
| `no-emoji-in-ui` | Emoji used as interface | emoji in JSX text or a string literal passed as a JSX child | emoji inside `Text("…")` | warning |
| `no-em-dash-in-copy` | The em dash, the most-cited AI tell in copy | `—` in JSX text or a string literal passed as a JSX child | `—` inside `Text("…")` | warning |

## Not linted, on purpose

Hierarchy, one focal point, alignment, grouping, what to cut: these need eyes. They're in `DESIGN.md`'s principles and the screenshot critique, not here.
