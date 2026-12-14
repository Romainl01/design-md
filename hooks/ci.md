# CI

Same rules as the hook, but on the whole tree. Fail the build on errors.

```yaml
# .github/workflows/design-lint.yml  (RN app: ubuntu / Swift app: macos)
jobs:
  eslint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npx eslint .   # reads eslint-suppressions.json, so only new errors fail
  swiftlint:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4
      - run: brew install swiftlint
      - run: swiftlint lint --baseline .swiftlint.baseline --reporter github-actions-logging
```
