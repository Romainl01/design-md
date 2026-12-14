const run = require('./helper');
const e = [{ messageId: 'raw' }];
run('no-raw-type', [
  `const s = { ...type.body }`,
  `const s = { fontSize: size, lineHeight: tokens.lh, fontFamily: fonts.sans }`,
  { code: `const s = { fontSize: 16, fontWeight: '600', fontFamily: 'Inter' }`, filename: 'src/theme/type.ts' },
], [
  { code: `const s = { fontSize: 16 }`, errors: e },
  { code: `const s = { lineHeight: 20, letterSpacing: -0.2 }`, errors: Array(2).fill(e[0]) },
  { code: `const s = { fontWeight: '600' }`, errors: e },
  { code: `const s = { fontFamily: 'Inter-Bold' }`, errors: e },
  { code: `const s = { fontSize: big ? 20 : size }`, errors: e },
]);
