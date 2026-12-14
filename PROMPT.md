# Setup prompt

Paste this into Claude Code, Cursor or Codex at the root of an Expo / React Native or Swift app.

```text
Set up DESIGN.md and its linter for this project, from https://github.com/Romainl01/design-md.
Don't change any screen.

1. Stack: Expo / React Native (react-native in package.json), Swift (.xcodeproj or
   Package.swift), or both.

2. DESIGN.md: copy it to the root. Keep everything above "## 0." word for word. Replace
   {Product} and {product} with this app's name, {Name} with mine.
   If the project already has a design.md (any case), migrate it, never overwrite it:
   - Move its product content into §0 to §11: position, colours, type, components,
     motion, haptics, copy, traps, open questions. Keep its wording.
   - Keep every rejected item and every struck rule, with its date and quote, in §10.
     Write each rule in its section and point the row to it.
   - Drop only what the new common part above "## 0." already says (craft bar, four
     tells, principles, banned list). A product-specific exception to it stays, with its
     reason, in the matching section.
   - Dated history (rounds, direction changes) goes to docs/{product}.md, not DESIGN.md.
   - Keep the old file's name if CLAUDE.md and other docs link to it; otherwise rename it
     to DESIGN.md and fix every link.
   - Before deleting anything, list what moved where and what was dropped, and wait for my OK.

3. Fill §1 to §9 from the code: the theme files, the shared components, three screens.
   Write token names, never raw values. Don't invent: what the code can't answer goes
   under §11 Open. Write §0 last.

4. Tokens: check the theme has two layers, primitives and roles, and that components use
   roles only. If not, don't refactor: write the gap under §11 Open.

5. Linter.
   - RN: copy lint/eslint/ to tools/eslint-plugin-design-md/, then
     `npm i -D file:tools/eslint-plugin-design-md @eslint-community/eslint-plugin-eslint-comments`
     (the plugin needs both), add its recommended config to
     eslint.config.js with settings.designMd.themeDir and componentsDir set to this
     project's folders.
   - Swift: merge the custom_rules of lint/swiftlint/.swiftlint.yml into the project's
     .swiftlint.yml, with the Theme path adjusted.
   - Run it once on one file to check the config loads. Freeze what already fails as a baseline, so new code meets the rules and old
     code is cleaned over time: `npx eslint . --suppress-rule design-md/<id>` for each
     error-level rule; `swiftlint lint --write-baseline .swiftlint.baseline` for Swift.
     Commit the baseline file. Write the count per rule under §11 Open.

6. Hook: copy hooks/design-lint.sh to .claude/hooks/ (chmod +x) and merge
   hooks/settings.snippet.json into .claude/settings.json, so every edit is linted and
   errors come back to the agent in the same turn.

7. Add the block from CLAUDE.snippet.md to CLAUDE.md (or AGENTS.md).

8. Ask me at most five questions, as clickable choices if you can, for what the code
   can't say: the one idea, the accent, my references, what I've already rejected.

9. Show me the diff and the lint counts per rule.
```
