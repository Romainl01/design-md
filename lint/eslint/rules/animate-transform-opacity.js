'use strict';
const { createRule, keyName } = require('../lib/utils');

const LAYOUT = /^(?:width|height|top|left|right|bottom|(?:margin|padding)(?:Horizontal|Vertical|Top|Bottom|Left|Right|Start|End)?)$/;

function isAnimatedStyleCall(node) {
  const c = node.type === 'CallExpression' && node.callee;
  return !!c && ((c.type === 'Identifier' && c.name === 'useAnimatedStyle') ||
    (c.type === 'MemberExpression' && !c.computed && c.property.name === 'useAnimatedStyle'));
}

module.exports = createRule(
  'Disallow animating layout properties from useAnimatedStyle.',
  { layout: 'Animating {{prop}} forces layout every frame. Animate transform or opacity instead (see DESIGN.md §6 Motion).' },
  (context) => {
    const isCallback = (fn) =>
      fn && fn.parent && isAnimatedStyleCall(fn.parent) && fn.parent.arguments[0] === fn;
    const checkObject = (obj) => {
      for (const p of obj.properties) {
        if (p.type !== 'Property') continue;
        const k = keyName(p);
        if (k && LAYOUT.test(k)) context.report({ node: p, messageId: 'layout', data: { prop: k } });
      }
    };
    const enclosingFn = (node) => {
      const anc = context.sourceCode.getAncestors(node);
      for (let i = anc.length - 1; i >= 0; i--) {
        if (/Function/.test(anc[i].type)) return anc[i];
      }
      return null;
    };
    return {
      ArrowFunctionExpression(node) {
        if (isCallback(node) && node.body.type === 'ObjectExpression') checkObject(node.body);
      },
      ReturnStatement(node) {
        if (node.argument && node.argument.type === 'ObjectExpression' && isCallback(enclosingFn(node))) {
          checkObject(node.argument);
        }
      },
    };
  },
);
