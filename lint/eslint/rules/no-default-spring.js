'use strict';
const { createRule, isTheme } = require('../lib/utils');

const calleeName = (c) =>
  c.type === 'Identifier' ? c.name : c.type === 'MemberExpression' && !c.computed ? c.property.name : null;

module.exports = createRule(
  'Disallow withSpring without a config, springify() and the spring layout preset.',
  {
    config: 'Default spring. Pass a spring config token from theme as the second argument (see DESIGN.md §6 Motion).',
    springify: 'Default spring via springify(). Use a timing or spring config token from theme instead (see DESIGN.md §6 Motion).',
    preset: 'Default spring preset. Use a layout animation config from theme (see DESIGN.md §6 Motion).',
  },
  (context) => {
    if (isTheme(context)) return {};
    return {
      CallExpression(node) {
        const name = calleeName(node.callee);
        if (name === 'withSpring' && node.arguments.length < 2 && !node.arguments.some((a) => a.type === 'SpreadElement')) {
          context.report({ node, messageId: 'config' });
        } else if (name === 'springify' && node.callee.type === 'MemberExpression' && node.arguments.length === 0) {
          context.report({ node, messageId: 'springify' });
        }
      },
      MemberExpression(node) {
        if (
          !node.computed &&
          node.property.name === 'spring' &&
          node.object.type === 'MemberExpression' &&
          node.object.property.name === 'Presets' &&
          node.object.object.type === 'Identifier' &&
          node.object.object.name === 'LayoutAnimation'
        ) {
          context.report({ node, messageId: 'preset' });
        }
      },
    };
  },
);
