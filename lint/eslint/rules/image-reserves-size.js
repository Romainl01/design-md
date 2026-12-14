'use strict';
const { createRule, importInfo, jsxAttr, hasSpreadAttr } = require('../lib/utils');
const { elementStyle, styleProps } = require('../lib/style');

const SOURCES = new Set(['react-native', 'expo-image']);

module.exports = createRule(
  'Require images to reserve their size.',
  { size: 'Image without a reserved size. Set width and height, or aspectRatio, so layout does not jump (see DESIGN.md P7).' },
  (context) => ({
    JSXOpeningElement(node) {
      if (node.name.type !== 'JSXIdentifier') return;
      const info = importInfo(context, node, node.name.name);
      if (!info || info.imported !== 'Image' || !SOURCES.has(info.source)) return;
      if (hasSpreadAttr(node) || jsxAttr(node, 'className')) return;
      const has = (n) => !!jsxAttr(node, n);
      if (has('aspectRatio') || (has('width') && has('height'))) return;
      const { objects, complete } = elementStyle(context, node);
      const props = styleProps(objects);
      if (props.has('aspectRatio') || (props.has('width') && props.has('height'))) return;
      if (!complete) return;
      context.report({ node, messageId: 'size' });
    },
  }),
);
