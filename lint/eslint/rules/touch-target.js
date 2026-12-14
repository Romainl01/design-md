'use strict';
const { createRule, PRESSABLES, jsxAttr, hasSpreadAttr, numberValue, leaves } = require('../lib/utils');
const { elementStyle, styleProps } = require('../lib/style');

module.exports = createRule(
  'Require pressables to be at least 44pt or have a hitSlop.',
  { small: 'Touch target under 44. Make it at least 44 or add hitSlop (see DESIGN.md P7).' },
  (context) => ({
    JSXOpeningElement(node) {
      if (node.name.type !== 'JSXIdentifier' || !PRESSABLES.has(node.name.name)) return;
      if (hasSpreadAttr(node) || jsxAttr(node, 'hitSlop')) return;
      const props = styleProps(elementStyle(context, node).objects);
      for (const key of ['width', 'height']) {
        const v = props.get(key);
        if (!v) continue;
        for (const leaf of leaves(v)) {
          const n = numberValue(leaf);
          if (n !== null && n > 0 && n < 44) {
            context.report({ node: leaf, messageId: 'small' });
            return;
          }
        }
      }
    },
  }),
);
