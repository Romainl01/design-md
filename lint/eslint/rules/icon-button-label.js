'use strict';
const { createRule, PRESSABLES, jsxAttr, hasSpreadAttr } = require('../lib/utils');

const TEXTY = /(?:Text|Label|Title|Caption|Heading|Typography)$/;
const LABELS = ['accessibilityLabel', 'aria-label', 'accessibilityLabelledBy', 'aria-labelledby'];

// true when the children may hold text (or can't be told).
function mayHoldText(children) {
  for (const c of children) {
    if (c.type === 'JSXText') {
      if (c.value.trim()) return true;
    } else if (c.type === 'JSXExpressionContainer') {
      if (c.expression.type !== 'JSXEmptyExpression') return true; // dynamic: can't tell
    } else if (c.type === 'JSXSpreadChild') {
      return true;
    } else if (c.type === 'JSXElement') {
      const n = c.openingElement.name;
      const name = n.type === 'JSXIdentifier' ? n.name : n.type === 'JSXMemberExpression' ? n.property.name : '';
      if (TEXTY.test(name)) return true;
      if (c.openingElement.attributes.some((a) => a.type === 'JSXSpreadAttribute' || (a.name && a.name.name === 'children'))) return true;
      if (mayHoldText(c.children)) return true;
    } else if (c.type === 'JSXFragment') {
      if (mayHoldText(c.children)) return true;
    }
  }
  return false;
}

module.exports = createRule(
  'Require an accessibilityLabel on pressables that hold no text.',
  { label: 'Icon-only button has no name for screen readers. Add accessibilityLabel (see DESIGN.md P7).' },
  (context) => ({
    JSXElement(node) {
      const open = node.openingElement;
      if (open.name.type !== 'JSXIdentifier' || !PRESSABLES.has(open.name.name)) return;
      if (hasSpreadAttr(open) || LABELS.some((l) => jsxAttr(open, l))) return;
      if (!node.children.length) return; // overlay / backdrop, nothing to name
      if (mayHoldText(node.children)) return;
      context.report({ node: open, messageId: 'label' });
    },
  }),
);
