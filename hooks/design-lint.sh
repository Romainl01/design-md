#!/usr/bin/env bash
# PostToolUse hook (Edit|Write|MultiEdit): runs ESLint / SwiftLint on the edited file.
# Errors  -> exit 2, report on stderr (Claude must fix in the same turn).
# Warnings only -> exit 0, JSON additionalContext (shown to Claude, not blocking).
# Requires bash + jq. Skips silently if the tool or config is missing.

input=$(cat)
file=$(jq -r '.tool_input.file_path // empty' <<<"$input" 2>/dev/null)
[ -n "$file" ] && [ -f "$file" ] || exit 0

root="${CLAUDE_PROJECT_DIR:-$(jq -r '.cwd // empty' <<<"$input")}"
[ -n "$root" ] || root=$(pwd)

out="" status=0
case "$file" in
  *.ts|*.tsx|*.js|*.jsx)
    compgen -G "$root/eslint.config.*" >/dev/null || compgen -G "$root/.eslintrc*" >/dev/null || exit 0
    command -v npx >/dev/null || exit 0
    out=$(cd "$root" && npx --no-install eslint "$file" 2>&1); status=$?
    # exit 1 = lint errors; 2 = eslint crashed (config problem): don't block, but say so
    if [ "$status" -gt 1 ]; then
      jq -n --arg ctx "Design lint could not run: ESLint failed on $file (config or missing dependency). Fix the ESLint setup so design rules are checked:
$out" '{hookSpecificOutput:{hookEventName:"PostToolUse",additionalContext:$ctx}}'
      exit 0
    fi
    [ "$status" -eq 1 ] && has_err=1 || has_err=0
    ;;
  *.swift)
    command -v swiftlint >/dev/null || exit 0
    baseline=()
    [ -f "$root/.swiftlint.baseline" ] && baseline=(--baseline "$root/.swiftlint.baseline")
    out=$(cd "$root" && swiftlint lint --quiet "${baseline[@]}" "$file" 2>&1); status=$?
    has_err=0
    grep -q ': error:' <<<"$out" && has_err=1
    ;;
  *) exit 0 ;;
esac

[ -n "$out" ] || exit 0

if [ "$has_err" -eq 1 ]; then
  {
    echo "Design lint errors in $file. Fix them now, using the tokens named in each message:"
    echo "$out"
  } >&2
  exit 2
fi

jq -n --arg ctx "Design lint warnings in $file (non-blocking, fix if cheap):
$out" '{hookSpecificOutput:{hookEventName:"PostToolUse",additionalContext:$ctx}}'
exit 0
