const run = require('./helper');
const e = [{ messageId: 'raw' }];
run('no-raw-spacing', [
  `const s = { padding: 0, margin: 0, gap: 0 }`,
  `const s = { padding: space.md, marginTop: space[2], gap: tokens.gap }`,
  `const s = { padding: '10%' }`,
  `const s = { width: 12, height: 8 }`,
  { code: `const s = { padding: 8, gap: 4 }`, filename: 'src/theme/spacing.ts' },
], [
  { code: `const s = { padding: 8 }`, errors: e },
  { code: `const s = { marginHorizontal: 16 }`, errors: e },
  { code: `const s = { marginTop: -4 }`, errors: e },
  { code: `const s = { gap: 12, rowGap: 4, columnGap: 6 }`, errors: Array(3).fill(e[0]) },
  { code: `const s = { paddingStart: x ? 8 : space.md }`, errors: e },
  { code: `const s = { 'paddingTop': 3 }`, errors: e },
]);
