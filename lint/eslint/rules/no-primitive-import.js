'use strict';
const path = require('node:path');
const { createRule, isTheme, getSettings, stringValue } = require('../lib/utils');

module.exports = createRule(
  'Disallow importing theme/primitives outside the theme folder.',
  { primitive: 'Primitive import. Use the semantic roles exported by theme, not theme/primitives (see DESIGN.md §2 Colour).' },
  (context) => {
    if (isTheme(context)) return {};
    const base = path.posix.basename(getSettings(context).themeDir.replace(/\/+$/, ''));
    const re = new RegExp(`(?:^|/)${base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/primitives(?:$|[/.])`);
    const check = (node, src) => {
      if (src && re.test(src)) context.report({ node, messageId: 'primitive' });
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
