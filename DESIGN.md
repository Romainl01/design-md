# DESIGN.md · {Product}

How {Product} looks, reads, moves and feels in the hand, as it is today. Read it before any visual change.

- **Values live in the theme** (`theme/` or `Theme/`). This file names tokens and says when to reach for them; it never repeats a value.
- **Every rule carries its reason.** A rule without one gets broken by the next good argument.
- **The linter checks the mechanical part** ([rules](https://github.com/Romainl01/design-md/blob/main/lint/RULES.md)): raw values, press feedback, haptics, copy tics. This file covers what needs eyes. A lint error is a rule from this file, not a style nit.

## How this file is kept

1. **First correction: fix the screen.** The file doesn't change.
2. **Same correction twice: it's a missing rule.** Write the rule in its section, then add the quote to §10 with a pointer to that rule.
3. **A correction on one screen is a rule for the whole product.** Fix the shared component, then say which other screens it touched.
4. **A rule a machine can check goes to the linter.** Grep or AST can see it? Add the lint rule and keep one line here.
5. **A wrong rule is struck, never deleted.** Strike the old wording in place, date the change, so no session proposes it again.
6. **This is a standard, not a log.** The story of each decision goes to `docs/{product}.md`; this file keeps the rule it left behind.
7. **Disabling a lint rule takes a reason** in the same comment. A value without a reason is an accident, not a decision.

## The four tells

AI slop shows through four symptoms. Each has a counter below.

- **Cluttered**: nothing leads. Countered by P1 to P4.
- **Inconsistent**: each screen reinvents the system. Countered by tokens (P5) and the linter.
- **Unresponsive**: a tap shows nothing, or shows it late. Countered by P6.
- **Brittle**: built for the data the agent wrote. Countered by P7.

## Principles

Cite them by number ("breaks P2"). They sit above every section below: a screen that passes the sections but breaks a principle isn't done. A choice made on purpose further down, written with its reason, wins over a ban here; when a token and a principle conflict with no reason attached, flag it to {Name} instead of picking one.

- **P1 · One focal point.** One primary action per screen; only it looks tappable. Cut before you add: hide what isn't needed now, remove what nobody uses. *Reason: each prompt adds one reasonable thing, and nobody looks at the whole screen.*
- **P2 · Three levels of hierarchy, at most.** Size, weight or colour, never all three at once to say the same thing. *Reason: a fourth level stops reading as order and starts reading as noise.*
- **P3 · Shared edges.** Things line up on a common leading edge, baseline or centre line. *Reason: alignment is invisible when right and looks sloppy at once when wrong.*
- **P4 · Group with space, not boxes.** A card or a divider is a last resort. *Reason: boxes everywhere is the first AI fingerprint people notice.*
- **P5 · One of each.** One type family, one accent, one shape language, one icon set, one photo treatment. Same thing, same look, everywhere, from the tokens. *Reason: the failure reads like several designers who never met.*
- **P6 · Every touch answers at once.** Feedback on press-down, motion that can be caught mid-flight, results shown before the network confirms. *Reason: no feedback and late feedback look the same: broken.*
- **P7 · Built for real data.** Every screen ships its empty, loading, error, overflow and offline states, each one looked at. *Reason: the agent tests with short names and a fast network; users don't.*
- **P8 · Every choice serves the one idea** (§1). Borrow patterns people already know; show system UI the way the system shows it. *Reason: a metaphor that needs decoding fails, and a reinvented pattern is one more thing to learn.*

## Tokens

Two layers, so the agent picks a role, never a value.

- **Primitives** (`theme/primitives`): raw values with no meaning (`sand.900`, `space.4`). Only the theme reads them.
- **Roles** (semantic tokens): what a value is for (`content.secondary`, `surface.raised`, `space.inset`). Components use roles only. Dark mode swaps the primitives behind a role, so no screen handles it.
- No new token or component without {Name}'s OK. A value a rounding away from a token is that token.

## Numbers

- **Contrast**: text ≥ 4.5:1, large text and icons ≥ 3:1, measured with a checker in light and dark separately. *Reason: a pair that passes in one mode can fail in the other.*
- **Type**: three text sizes per section at most. Body scales with Dynamic Type / font scale up to the largest accessibility size without hiding the primary action.
- **Touch**: 44×44 pt on iOS, 48×48 dp on Android; code shared across both takes 48. The hit area can extend past the drawn shape.
- **Time**: first visible response under 100 ms; anything people repeat animates under 300 ms or not at all. Once-seen moments (a reveal, a celebration) may run longer.
- **Space**: one spacing scale, on a 4 pt grid.

## Unresponsive: the rules

From Apple's *Designing Fluid Interfaces* (WWDC 2018) and Emil Kowalski's work.

- A pressable answers on press-down: scale to `0.97` or a fill change, eased out over 100 to 160 ms. The shared pressable does it; screens don't build their own.
- A gesture tracks the finger 1:1 and keeps its velocity on release. A sheet follows the drag and dismisses by swipe.
- Motion is interruptible: a new input retargets it from where it is, never waits for it to end.
- A spring overshoots only when the gesture that released it carried momentum. Everything else is critically damped.
- Menus and popovers grow from what opened them; only modals and sheets come from the edge or the centre.
- A near-certain outcome (like, toggle, reorder) shows at once and rolls back if the request fails.
- Reduce Motion means fewer, gentler animations: fades and colour changes that aid understanding stay; movement, parallax and scale go.
- A haptic marks a meaning, never a touch (§7).

## Brittle: the rules

- **Loading**: a skeleton shaped like the content coming, shown only after 150 to 300 ms so a fast answer never flashes it.
- **Empty**: what to do first and the button to do it, never one grey line.
- **Error**: said where it happened, in words, keeping what was on screen and what was typed; retried by itself when it can. A button only when the person has to act.
- **Overflow**: test every row with the longest real value (a 40-character name, a 7-digit amount). Truncate the label, keep the number whole.
- **Numbers that change in place** use tabular figures.
- **Inputs**: a label on each, the keyboard that fits the value, autofill hints set, the error next to the field, paste never blocked.
- **Keyboard and safe areas**: the primary action stays visible above the keyboard and inside the safe area on every device size.
- **Network**: every request has a timeout and a retry; the screen is checked on a slow connection and offline.

## Banned by default: they read as AI

- Gradient text, glow, neon, glass used as decoration.
- Pastel tinted cards, one colour per card, low-opacity labels, colour on the same colour.
- Card grids by default, boxes where space would group (P4).
- Emoji as interface, sparkles as decoration, emoji next to line icons.
- Default springs, counters re-counting from zero, sections fading in on scroll.
- Banners and cards piling onto a home: upsell, streak, tip, referral, quote.
- Copy tics: em dashes, "not X, it's Y", triplets of fragments, bolded punchlines, "Good morning, Maya".
- Invented content: fake reviews, made-up counts, placeholder stats left in.

## Critique before "done"

Screenshot the screen, critique it against P1 to P8, harshest first, fix, look again. Then check the states that hide failures:

- longest real value · empty · loading · error · offline
- dark mode · largest text size · Reduce Motion · smallest supported device

A reference from {Name} is for the one property {Name} names; take that and keep everything else. If none is named, ask. Last question: would {Name} use it, and does it look like one hand made it?

## 0. The shortest version
<!-- Five to eight lines, each pointing to its section. Written last. -->

## 1. Position
<!-- The one idea every screen serves, and what it rules out. -->

## 2. Colour
<!-- One row per role: role · token · light primitive · dark primitive · measured contrast against its background. The one accent and where it's allowed. -->

## 3. Type
<!-- Each family and its job. The scale by token name. Where emphasis is allowed, and how (weight, colour, italic: pick one). -->

## 4. Space and shape
<!-- Spacing tokens and when each applies. Radius tokens. Inner radius = outer radius minus the padding between them. Elevation, if any. -->

## 5. Components
<!-- One entry per shared component: when to use it, what it never does. The pressable, the button, the input, the sheet, the list row, the skeleton, the empty state. -->

## 6. Motion
<!-- Durations and curves by token name. What moves, what never does. What each becomes under Reduce Motion. -->

## 7. Haptics
<!-- One shared vocabulary, called through one wrapper. Default set, adjust to the product:
- Commit (medium impact): a step committed, a purchase, a shutter.
- Select (selection): a choice changed state; re-tapping the active one stays silent.
- Arrive (light impact): something landed for them, once per arrival.
- Success / Error (notification): once per flow at most.
- Silent: back, scroll, sheets, entrances, anything the app does by itself. -->

## 8. Copy
<!-- Voice in three lines. The copy rules that are design rules: title length, sentence case, what a button says, what an error says. -->

## 9. Traps
<!-- Numbered, so one can be cited ("§9.3"). Each: the symptom on screen, the cause (why the obvious fix fails), the fix that held. If a fix was tried and failed, say so, so the next session doesn't retry it. -->

## 10. What {Name} rejects
<!-- Settled: re-proposing one costs a review round. A row is added the second time a correction recurs. The rule itself lives in its section; the row keeps the words and points to it. A rule later found wrong is struck in place and dated, never removed. -->

| Quote | Date | On what | Rule |
| --- | --- | --- | --- |
| *(format example, replace)* ~~"no springs, anywhere"~~ → "no default springs" (2026-02-03) | 2026-01-20 | the share sheet | §6, P6 |

## 11. Open
<!-- Decisions not made yet, so nobody makes them silently. Concrete: a placeholder count to replace, a hardcoded value to move into the theme, a risk to flag. -->
