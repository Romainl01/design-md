const run = require('./helper');
const e = (n = 1) => Array(n).fill({ messageId: 'raw' });
run('no-raw-color', [
  `const s = { color: colors.text, backgroundColor: 'transparent' }`,
  `const s = { color: theme.fg, borderColor: cond ? colors.a : colors.b }`,
  `const x = <Icon color={colors.text} />`,
  `const s = { content: '#fff', label: 'red' }`,
  { code: `const s = { color: '#fff', backgroundColor: 'red' }`, filename: 'src/theme/colors.ts' },
  { code: `const s = { color: '#fff' }`, filename: 'theme/colors.js' },
  { code: `const s = { color: '#fff' }`, filename: 'src/design/colors.ts', settings: { designMd: { themeDir: 'design' } } },
], [
  { code: `const s = { color: '#fff' }`, errors: e() },
  { code: `const s = { backgroundColor: 'rgba(0,0,0,0.5)' }`, errors: e() },
  { code: 'const s = { backgroundColor: `rgba(0,0,0,${o})` }', errors: e() },
  { code: `const s = { tintColor: 'hsl(10, 50%, 50%)' }`, errors: e() },
  { code: `const s = { color: 'white' }`, errors: e() },
  { code: `const s = { color: ok ? '#0f0' : colors.x }`, errors: e() },
  { code: `const x = <Icon color="#123456" />`, errors: e() },
  { code: `const x = <Svg fill={'red'} />`, errors: e() },
  { code: `const x = <LinearGradient colors={['#000', colors.a]} />`, errors: e() },
  { code: `const s = { color: '#fff' }`, filename: 'src/themes/colors.ts', errors: e() },
]);
