# design-md

A DESIGN.md for mobile apps (Expo / React Native and Swift), and the linter that holds an agent to it.

Agents have no taste. Left alone they ship the average of every app they were trained on. DESIGN.md is the brief they read before every screen: the principles that need eyes, the tokens, and every correction you've made. The linter checks the part a machine can see.

## Why a linter

A rule in a Markdown file is advice: the agent follows it most of the time, and the misses add up (roughly 10 to 20 % in practice). The longer the session, the less weight a rule read at the start carries. A linter never forgets.

The proof is in apps that already have a DESIGN.md: their "Open" sections list hardcoded tints to move into the theme and dozens of direct haptic calls to migrate. The rule was written down; the code drifted anyway.

So the work is split:

- **DESIGN.md** says *why*, and holds what needs judgment: hierarchy, focus, what to cut.
- **The linter** says *where*: a raw colour, an off-scale space, a tap without feedback, a haptic outside the vocabulary.
- **A Claude Code hook** runs the linter after every edit and sends errors back, so the agent fixes them in the same turn.
- **A baseline** freezes what already fails, so an existing app adopts it without a big-bang cleanup.

## What's in it

```
DESIGN.md            the template: principles, tokens, rules, then sections 0–11 to fill
PROMPT.md            the one prompt that installs everything in an app
CLAUDE.snippet.md    the block added to CLAUDE.md / AGENTS.md
lint/RULES.md        every lint rule, its tell, its RN and Swift check
lint/eslint/         eslint-plugin-design-md (Expo / React Native)
lint/swiftlint/      custom rules for SwiftLint
hooks/               the Claude Code hook and its settings block, plus CI
```

## Install

Paste [PROMPT.md](PROMPT.md) into your agent at the root of the app.

## Working with the agent

1. **Give it eyes.** Screenshot, "critique this screen against P1 to P8, harshest first", fix, repeat.
2. **Name the one property you take from a reference.** "Match this density, keep my colours." A bare screenshot gives a bad copy of someone else's app.
3. **Use the precise word.** "Make it cleaner" costs an iteration; "fix the hierarchy" doesn't. Hierarchy, negative space, contrast ratio, semantic token, active state, ease-out, skeleton, text overflow.
4. **Correct twice, then write it down.** The second time is a rule (DESIGN.md, "How this file is kept").

## Credits

Vercel's [design.md write-up](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md) (guidance earned through an eval loop, checks for what's mechanical). Google's [DESIGN.md spec](https://github.com/google-labs-code/design.md). Emil Kowalski on semantic tokens and motion. Apple's *Designing Fluid Interfaces* (WWDC 2018). Rémi Guyot's HORSE method, folded into P1.

## License

MIT. Copy it, change it, ship it.
