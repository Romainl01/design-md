'use strict';
const { createRule, isTheme, stringValue } = require('../lib/utils');

const MODULES = new Set(['expo-haptics', 'react-native-haptic-feedback']);

module.exports = createRule(
  'Disallow importing haptics libraries outside the theme folder.',
  { haptics: 'Direct haptics. Use the shared haptics helper from theme (see DESIGN.md §7 Haptics).' },
  (context) => {
    if (isTheme(context)) return {};
    const check = (node, src) => {
      if (src && MODULES.has(src)) context.report({ node, messageId: 'haptics' });
    };
    return {
      ImportDeclaration: (n) => check(n.source, n.source.value),
      ExportNamedDeclaration: (n) => n.source && check(n.source, n.source.value),
      ExportAllDeclaration: (n) => check(n.source, n.source.value),
      ImportExpression: (n) => check(n.source, stringValue(n.source)),
      CallExpression(n) {
        if (n.callee.type === 'Identifier' && n.callee.name === 'require' && n.arguments[0]) {
          check(n.arguments[0], stringValue(n.arguments[0]));
        }
      },
    };
  },
);
