# eslint-plugin-design-md

Enforces the mechanical rules of a `DESIGN.md` in Expo / React Native apps, so agents can't hardcode values. Rule list and levels: `../RULES.md`.

## Install

```sh
npm i -D eslint-plugin-design-md @eslint-community/eslint-plugin-eslint-comments
```

## Expo `eslint.config.js` (flat config)

```js
const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');
const designMd = require('eslint-plugin-design-md');

module.exports = defineConfig([
  expo,
  designMd.configs.recommended,
  {
    settings: {
      designMd: { themeDir: 'theme', componentsDir: 'components/ui' }, // defaults
    },
  },
]);
```

`recommended` registers the plugin, sets every rule at its RULES.md level, and enables
`@eslint-community/eslint-comments/require-description`: a disable needs a reason.

```js
// eslint-disable-next-line design-md/no-raw-color -- matches the camera's flash colour
```

Files under a `/theme/` path segment are exempt from the token rules; `components/ui` is exempt from
`pressable-from-ds` and `no-bare-spinner`.
