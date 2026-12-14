'use strict';
const { createRule, isTheme, keyName, leaves, stringValue, unwrap } = require('../lib/utils');
const { isRawColor } = require('../lib/colors');

const COLOR_KEY = /^(?:color|[a-z]\w*Color|fill|stroke|colors)$/;

module.exports = createRule(
  'Disallow hand-written colours outside the theme folder.',
  { raw: 'Raw colour. Use a semantic colour token from theme (see DESIGN.md §2 Colour).' },
  (context) => {
    if (isTheme(context)) return {};

    function check(valueNode, key) {
      for (let leaf of leaves(valueNode)) {
        leaf = unwrap(leaf);
        if (key === 'colors' && leaf.type === 'ArrayExpression') {
          for (const el of leaf.elements) if (el && el.type !== 'SpreadElement') check(el, 'color');
          continue;
        }
        let s = stringValue(leaf);
        if (s === null && leaf.type === 'TemplateLiteral') {
          // `rgba(0,0,0,${x})`: the colour function is still hand-written
          s = leaf.quasis[0].value.cooked || '';
          if (!/^\s*(?:rgb|rgba|hsl|hsla|hwb)\s*\(/i.test(s)) continue;
        }
        if (s !== null && isRawColor(s)) context.report({ node: leaf, messageId: 'raw' });
      }
    }

    return {
      Property(node) {
        if (node.parent.type !== 'ObjectExpression') return;
        const k = keyName(node);
        if (k && COLOR_KEY.test(k)) check(node.value, k);
      },
      JSXAttribute(node) {
        if (node.name.type !== 'JSXIdentifier' || !COLOR_KEY.test(node.name.name)) return;
        if (!node.value) return;
        if (node.value.type === 'JSXExpressionContainer') check(node.value.expression, node.name.name);
        else check(node.value, node.name.name);
      },
    };
  },
);
