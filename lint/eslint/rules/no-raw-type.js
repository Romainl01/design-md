'use strict';
const { createRule, isTheme, keyName, leaves, numberValue, unwrap } = require('../lib/utils');

const KEY = /^(?:fontSize|lineHeight|letterSpacing|fontWeight|fontFamily)$/;

module.exports = createRule(
  'Disallow literal font styles outside the theme folder.',
  { raw: 'Raw text style. Use a type role from theme (see DESIGN.md §3 Type).' },
  (context) => {
    if (isTheme(context)) return {};
    return {
      Property(node) {
        if (node.parent.type !== 'ObjectExpression') return;
        const k = keyName(node);
        if (!k || !KEY.test(k)) return;
        for (const leaf of leaves(node.value)) {
          const n = numberValue(leaf);
          const isLiteral = (leaf, n) => n !== null || (unwrap(leaf).type === 'Literal' && typeof unwrap(leaf).value === 'string');
          if (isLiteral(leaf, n)) context.report({ node: leaf, messageId: 'raw' });
        }
      },
    };
  },
);
