'use strict';
const { createRule } = require('../lib/utils');
const { copyVisitors } = require('../lib/copy');

const EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F|\p{Regional_Indicator}|[\u2764\u2714\u2716]/u;

module.exports = createRule(
  'Disallow emoji used as interface in JSX copy.',
  { emoji: 'Emoji as interface. Use an icon from the design system, or remove it (see DESIGN.md "Banned by default").' },
  (context) => copyVisitors((s) => EMOJI.test(s), (node) => context.report({ node, messageId: 'emoji' })),
);
