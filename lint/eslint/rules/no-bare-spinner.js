'use strict';
const { createRule, isComponents } = require('../lib/utils');

module.exports = createRule(
  'Disallow ActivityIndicator outside the components folder.',
  { spinner: 'Bare spinner. Use a skeleton from components, or the shared loading component (see DESIGN.md P7).' },
  (context) => {
    if (isComponents(context)) return {};
    return {
      ImportDeclaration(node) {
        if (node.source.value !== 'react-native') return;
        for (const s of node.specifiers) {
          if (s.type === 'ImportSpecifier' && (s.imported.name || s.imported.value) === 'ActivityIndicator') {
            context.report({ node: s, messageId: 'spinner' });
          }
        }
      },
    };
  },
);
