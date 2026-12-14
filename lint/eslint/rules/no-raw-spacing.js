'use strict';
const { createRule, isTheme, keyName, leaves, numberValue, unwrap } = require('../lib/utils');

const KEY = /^(?:(?:padding|margin)(?:Horizontal|Vertical|Top|Bottom|Left|Right|Start|End)?|gap|rowGap|columnGap)$/;

module.exports = createRule(
  'Disallow number literals in padding, margin and gap outside the theme folder.',
  { raw: 'Raw spacing. Use a spacing token from theme (see DESIGN.md §4 Space and shape).' },
  (context) => {
    if (isTheme(context)) return {};
    return {
      Property(node) {
        if (node.parent.type !== 'ObjectExpression') return;
        const k = keyName(node);
        if (!k || !KEY.test(k)) return;
        for (const leaf of leaves(node.value)) {
          const n = numberValue(leaf);
          const isLiteral = (_leaf, n) => n !== null && n !== 0;
          if (isLiteral(leaf, n)) context.report({ node: leaf, messageId: 'raw' });
        }
      },
    };
  },
);
