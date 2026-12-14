'use strict';
const { keyName, unwrap, findVariable } = require('./utils');

function isStyleSheetCall(node, fn) {
  return (
    node &&
    node.type === 'CallExpression' &&
    node.callee.type === 'MemberExpression' &&
    node.callee.object.type === 'Identifier' &&
    node.callee.object.name === 'StyleSheet' &&
    node.callee.property.name === fn
  );
}

function constInit(context, id) {
  const v = findVariable(context.sourceCode.getScope(id), id.name);
  if (!v || v.defs.length !== 1) return null;
  const def = v.defs[0];
  if (def.type !== 'Variable' || def.node.id.type !== 'Identifier' || !def.node.init) return null;
  return def.node.init;
}

function toObject(context, node, depth) {
  node = unwrap(node);
  if (!node || depth > 5) return null;
  if (node.type === 'ObjectExpression') return node;
  if (isStyleSheetCall(node, 'create')) return toObject(context, node.arguments[0], depth + 1);
  if (node.type === 'Identifier') {
    const init = constInit(context, node);
    return init ? toObject(context, init, depth + 1) : null;
  }
  return null;
}

// Resolve a style expression to the object literals it is made of.
// complete=false means part of it could not be resolved statically.
function resolveStyle(context, node, depth = 0, acc = { objects: [], complete: true }) {
  node = unwrap(node);
  if (!node) return acc;
  if (depth > 6) {
    acc.complete = false;
    return acc;
  }
  switch (node.type) {
    case 'Literal':
      if (node.value === null || node.value === false) return acc;
      acc.complete = false;
      return acc;
    case 'ObjectExpression':
      acc.objects.push(node);
      if (node.properties.some((p) => p.type === 'SpreadElement')) acc.complete = false;
      return acc;
    case 'ArrayExpression':
      for (const el of node.elements) {
        if (!el) continue;
        if (el.type === 'SpreadElement') acc.complete = false;
        else resolveStyle(context, el, depth + 1, acc);
      }
      return acc;
    case 'ConditionalExpression':
      resolveStyle(context, node.consequent, depth + 1, acc);
      resolveStyle(context, node.alternate, depth + 1, acc);
      return acc;
    case 'LogicalExpression':
      if (node.operator !== '&&') resolveStyle(context, node.left, depth + 1, acc);
      resolveStyle(context, node.right, depth + 1, acc);
      return acc;
    case 'ArrowFunctionExpression':
    case 'FunctionExpression': {
      if (node.body.type !== 'BlockStatement') return resolveStyle(context, node.body, depth + 1, acc);
      const rets = node.body.body.filter((s) => s.type === 'ReturnStatement' && s.argument);
      if (!rets.length) acc.complete = false;
      for (const r of rets) resolveStyle(context, r.argument, depth + 1, acc);
      return acc;
    }
    case 'Identifier': {
      if (node.name === 'undefined') return acc;
      const init = constInit(context, node);
      if (!init) {
        acc.complete = false;
        return acc;
      }
      return resolveStyle(context, init, depth + 1, acc);
    }
    case 'MemberExpression': {
      const prop = node.computed
        ? node.property.type === 'Literal' ? String(node.property.value) : null
        : node.property.name;
      const obj = prop && toObject(context, node.object, 0);
      const found = obj && obj.properties.find((p) => p.type === 'Property' && keyName(p) === prop);
      if (!found) {
        acc.complete = false;
        return acc;
      }
      return resolveStyle(context, found.value, depth + 1, acc);
    }
    case 'CallExpression':
      if (isStyleSheetCall(node, 'flatten') || isStyleSheetCall(node, 'compose')) {
        for (const a of node.arguments) resolveStyle(context, a, depth + 1, acc);
        return acc;
      }
      acc.complete = false;
      return acc;
    default:
      acc.complete = false;
      return acc;
  }
}

// key -> value node (last wins) for the resolvable parts.
function styleProps(objects) {
  const map = new Map();
  for (const o of objects) {
    for (const p of o.properties) {
      if (p.type !== 'Property') continue;
      const k = keyName(p);
      if (k) map.set(k, p.value);
    }
  }
  return map;
}

// Style of a JSX element, from its `style` attribute.
function elementStyle(context, opening) {
  const attr = opening.attributes.find(
    (a) => a.type === 'JSXAttribute' && a.name.name === 'style',
  );
  if (!attr) return { present: false, objects: [], complete: true };
  const expr = attr.value && attr.value.type === 'JSXExpressionContainer' ? attr.value.expression : null;
  if (!expr) return { present: true, objects: [], complete: false };
  return { present: true, ...resolveStyle(context, expr) };
}

module.exports = { resolveStyle, styleProps, elementStyle };
