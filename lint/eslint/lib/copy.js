'use strict';
const { leaves, stringValue } = require('./utils');

// Visit text that is rendered as JSX text or a string literal passed as a JSX child.
function copyVisitors(test, report) {
  return {
    JSXText(node) {
      if (test(node.value)) report(node);
    },
    JSXExpressionContainer(node) {
      if (node.parent.type !== 'JSXElement' && node.parent.type !== 'JSXFragment') return;
      for (const leaf of leaves(node.expression)) {
        const s = stringValue(leaf);
        if (s !== null && test(s)) report(leaf);
      }
    },
  };
}
module.exports = { copyVisitors };
