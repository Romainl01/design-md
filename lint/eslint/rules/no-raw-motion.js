'use strict';
const { createRule, isTheme, keyName, leaves, numberValue } = require('../lib/utils');

function rootName(node) {
  while (node && (node.type === 'MemberExpression' || node.type === 'CallExpression')) {
    node = node.type === 'MemberExpression' ? node.object : node.callee;
  }
  return node && node.type === 'Identifier' ? node.name : null;
}

module.exports = createRule(
  'Disallow literal durations and Easing curves outside the theme folder.',
  {
    duration: 'Raw duration. Use a duration token from theme (see DESIGN.md §6 Motion).',
    easing: 'Raw easing curve. Use an easing token from theme (see DESIGN.md §6 Motion).',
  },
  (context) => {
    if (isTheme(context)) return {};
    const insideEasing = (node) =>
      [...context.sourceCode.getAncestors(node), node].some(
        (a) => (a.type === 'CallExpression' || a.type === 'MemberExpression') && rootName(a) === 'Easing',
      );
    return {
      Property(node) {
        if (node.parent.type !== 'ObjectExpression' || keyName(node) !== 'duration') return;
        for (const leaf of leaves(node.value)) {
          const n = numberValue(leaf);
          if (n !== null && n !== 0) context.report({ node: leaf, messageId: 'duration' });
        }
      },
      // Easing.out(Easing.quad), Easing.bezier(...), bare Easing.linear
      MemberExpression(node) {
        if (rootName(node) !== 'Easing') return;
        if (node.parent.type === 'MemberExpression' && node.parent.object === node) return;
        if (node.parent.type === 'CallExpression' && node.parent.callee === node) return; // reported on the call
        if (insideEasing(node.parent)) return;
        context.report({ node, messageId: 'easing' });
      },
      CallExpression(node) {
        if (rootName(node) !== 'Easing') return;
        if (node.parent.type === 'MemberExpression') return;
        if (insideEasing(node.parent)) return;
        context.report({ node, messageId: 'easing' });
      },
    };
  },
);
