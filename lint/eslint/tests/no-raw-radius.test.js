const run = require('./helper');
const e = [{ messageId: 'raw' }];
run('no-raw-radius', [
  `const s = { borderRadius: 0 }`,
  `const s = { borderRadius: radius.md, borderTopLeftRadius: radius.lg }`,
  `const s = { borderWidth: 1 }`,
  { code: `const s = { borderRadius: 12 }`, filename: 'app/theme/radius.ts' },
], [
  { code: `const s = { borderRadius: 12 }`, errors: e },
  { code: `const s = { borderTopLeftRadius: 8 }`, errors: e },
  { code: `const s = { borderBottomEndRadius: ok ? 4 : radius.sm }`, errors: e },
  { code: `const s = { borderRadius: 12 }`, filename: 'src/theming/radius.ts', errors: e },
]);
