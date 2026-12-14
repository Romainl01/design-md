'use strict';
const pkg = require('./package.json');

const LEVELS = {
  'no-raw-color': 'error',
  'no-raw-spacing': 'error',
  'no-raw-radius': 'error',
  'no-raw-type': 'error',
  'no-primitive-import': 'error',
  'no-raw-motion': 'error',
  'no-direct-haptics': 'error',
  'pressable-from-ds': 'error',
  'no-default-spring': 'error',
  'animate-transform-opacity': 'warn',
  'image-reserves-size': 'warn',
  'input-declares-keyboard': 'warn',
  'icon-button-label': 'warn',
  'touch-target': 'warn',
  'no-bare-spinner': 'warn',
  'no-emoji-in-ui': 'warn',
  'no-em-dash-in-copy': 'warn',
};

const rules = {};
for (const id of Object.keys(LEVELS)) rules[id] = require(`./rules/${id}`);

const plugin = { meta: { name: pkg.name, version: pkg.version }, rules, configs: {} };

const ruleLevels = {};
for (const [id, level] of Object.entries(LEVELS)) ruleLevels[`design-md/${id}`] = level;

plugin.configs.recommended = {
  name: 'design-md/recommended',
  plugins: {
    'design-md': plugin,
    '@eslint-community/eslint-comments': require('@eslint-community/eslint-plugin-eslint-comments'),
  },
  rules: {
    ...ruleLevels,
    // eslint-disable comments need a `-- reason`
    '@eslint-community/eslint-comments/require-description': 'error',
  },
};

module.exports = plugin;
