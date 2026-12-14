# DESIGN.md SwiftLint rules

13 custom rules (`design_md_*`), mirror of the Swift column in `../RULES.md`. `Theme/` is exempt (path regex `/Theme/`).

## Merge into an existing config

1. Copy the `custom_rules:` block (not `only_rules`, it is for standalone use) into your `.swiftlint.yml`.
2. If you already have `custom_rules:`, add the `design_md_*` entries under it.
3. Keep your token folder named `Theme/`, or change the `excluded:` regex in each rule.

## Run

```sh
swiftlint lint --config .swiftlint.yml fixtures/   # expect hits on Bad.swift only
swiftlint lint --strict                            # CI: warnings fail too
```

Xcode: add a Run Script build phase after "Compile Sources":

```sh
if command -v swiftlint >/dev/null; then swiftlint lint --quiet; else echo "warning: swiftlint missing"; fi
```

## Opt out on one line, with a reason

`// swiftlint:disable:next design_md_no_raw_color - matches the camera's flash colour`

## Limits

Regex only, single line. `touch_target` checks `Button ... .frame(width:height:)` on one line; the emoji and em dash rules only look inside `Text("...")`.
