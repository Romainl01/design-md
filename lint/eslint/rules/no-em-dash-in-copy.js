'use strict';
const { createRule } = require('../lib/utils');
const { copyVisitors } = require('../lib/copy');

module.exports = createRule(
  'Disallow the em dash in JSX copy.',
  { dash: 'Em dash in copy. Rewrite with a comma, colon or full stop (see DESIGN.md "Banned by default").' },
  (context) => copyVisitors((s) => s.includes('\u2014'), (node) => context.report({ node, messageId: 'dash' })),
);
