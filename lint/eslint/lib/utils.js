'use strict';
const path = require('node:path');

const DEFAULTS = { themeDir: 'theme', componentsDir: 'components/ui' };

function getSettings(context) {
  const s = (context.settings && context.settings.designMd) || {};
  return {
    themeDir: s.themeDir || DEFAULTS.themeDir,
    componentsDir: s.componentsDir || DEFAULTS.componentsDir,
  };
}

function relPath(context) {
  const cwd = context.cwd || process.cwd();
  const file = context.filename || context.getFilename();
  return path.relative(cwd, path.resolve(cwd, file)).split(path.sep).join('/');
}

function inDir(context, dir) {
  const clean = String(dir).replace(/^\/+|\/+$/g, '');
  return `/${relPath(context)}`.includes(`/${clean}/`);
}

const isTheme = (context) => inDir(context, getSettings(context).themeDir);
const isComponents = (context) => inDir(context, getSettings(context).componentsDir);

function keyName(prop) {
  if (!prop || !prop.key) return null;
  if (!prop.computed && prop.key.type === 'Identifier') return prop.key.name;
  if (prop.key.type === 'Literal' && typeof prop.key.value === 'string') return prop.key.value;
  return null;
}

function unwrap(node) {
  while (
    node &&
    (node.type === 'TSAsExpression' ||
      node.type === 'TSSatisfiesExpression' ||
      node.type === 'TSNonNullExpression' ||
      node.type === 'TypeCastExpression')
  ) {
    node = node.expression;
  }
  return node;
}

// Flatten an expression into its possible leaf values (ternary / logical branches).
function leaves(node, out = []) {
  node = unwrap(node);
  if (!node) return out;
  if (node.type === 'ConditionalExpression') {
    leaves(node.consequent, out);
    leaves(node.alternate, out);
  } else if (node.type === 'LogicalExpression') {
    if (node.operator !== '&&') leaves(node.left, out);
    leaves(node.right, out);
  } else {
    out.push(node);
  }
  return out;
}

// Numeric value of a literal (supports unary minus), else null.
function numberValue(node) {
  node = unwrap(node);
  if (!node) return null;
  if (node.type === 'Literal' && typeof node.value === 'number') return node.value;
  if (
    node.type === 'UnaryExpression' &&
    (node.operator === '-' || node.operator === '+') &&
    node.argument.type === 'Literal' &&
    typeof node.argument.value === 'number'
  ) {
    return node.operator === '-' ? -node.argument.value : node.argument.value;
  }
  return null;
}

// String value of a static string / expression-free template literal, else null.
function stringValue(node) {
  node = unwrap(node);
  if (!node) return null;
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis.map((q) => q.value.cooked).join('');
  }
  return null;
}

function createRule(description, messages, create) {
  return {
    meta: { type: 'suggestion', docs: { description }, messages, schema: [] },
    create,
  };
}

function findVariable(scope, name) {
  while (scope) {
    const v = scope.set.get(name);
    if (v) return v;
    scope = scope.upper;
  }
  return null;
}

// Where a JSX identifier / identifier was imported from: { source, imported } or null.
function importInfo(context, node, name) {
  const scope = context.sourceCode.getScope(node);
  const v = findVariable(scope, name);
  if (!v || !v.defs.length) return null;
  const def = v.defs[0];
  if (def.type !== 'ImportBinding') return null;
  const spec = def.node;
  return {
    source: def.parent.source.value,
    imported: spec.type === 'ImportSpecifier' ? (spec.imported.name || spec.imported.value) : spec.type === 'ImportDefaultSpecifier' ? 'default' : '*',
  };
}

const PRESSABLES = new Set([
  'Pressable',
  'TouchableOpacity',
  'TouchableHighlight',
  'TouchableWithoutFeedback',
  'TouchableNativeFeedback',
]);

function jsxAttr(opening, name) {
  return opening.attributes.find(
    (a) => a.type === 'JSXAttribute' && a.name.type === 'JSXIdentifier' && a.name.name === name,
  );
}
const hasSpreadAttr = (opening) => opening.attributes.some((a) => a.type === 'JSXSpreadAttribute');

module.exports = {
  getSettings,
  relPath,
  inDir,
  isTheme,
  isComponents,
  keyName,
  unwrap,
  leaves,
  numberValue,
  stringValue,
  createRule,
  findVariable,
  importInfo,
  PRESSABLES,
  jsxAttr,
  hasSpreadAttr,
};
