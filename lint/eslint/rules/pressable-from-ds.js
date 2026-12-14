'use strict';
const { createRule, isComponents, getSettings } = require('../lib/utils');

const BANNED = new Set(['Pressable', 'TouchableOpacity', 'TouchableHighlight', 'TouchableWithoutFeedback']);

module.exports = createRule(
  'Require the design-system pressable instead of the react-native ones.',
  { ds: '{{name}} from react-native has no shared press feedback. Import the pressable from {{dir}} instead (see DESIGN.md P6).' },
  (context) => {
    if (isComponents(context)) return {};
    const dir = getSettings(context).componentsDir;
    return {
      ImportDeclaration(node) {
        if (node.source.value !== 'react-native') return;
        for (const s of node.specifiers) {
          if (s.type === 'ImportSpecifier' && BANNED.has(s.imported.name || s.imported.value)) {
            context.report({ node: s, messageId: 'ds', data: { name: s.imported.name || s.imported.value, dir } });
          }
        }
      },
    };
  },
);
