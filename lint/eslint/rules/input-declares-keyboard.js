'use strict';
const { createRule, importInfo, jsxAttr, hasSpreadAttr } = require('../lib/utils');

module.exports = createRule(
  'Require TextInput to declare its keyboard.',
  { keyboard: 'TextInput without keyboardType or inputMode. Declare one (e.g. keyboardType="email-address", or "default") (see DESIGN.md P7).' },
  (context) => ({
    JSXOpeningElement(node) {
      if (node.name.type !== 'JSXIdentifier') return;
      const info = importInfo(context, node, node.name.name);
      if (!info || info.imported !== 'TextInput' || info.source !== 'react-native') return;
      if (hasSpreadAttr(node) || jsxAttr(node, 'keyboardType') || jsxAttr(node, 'inputMode')) return;
      context.report({ node, messageId: 'keyboard' });
    },
  }),
);
