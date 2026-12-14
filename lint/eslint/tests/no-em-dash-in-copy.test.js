const run = require('./helper');
const e = [{ messageId: 'dash' }];
run('no-em-dash-in-copy', [
  `const x = <Text>Hello - world, 1–2</Text>`,
  `const x = <Text>{label}</Text>`,
  `// a comment — fine\nconst s = 'a — b'`,
], [
  { code: `const x = <Text>Plan — done</Text>`, errors: e },
  { code: `const x = <Text>{'Plan — done'}</Text>`, errors: e },
  { code: 'const x = <Text>{`a — b`}</Text>', errors: e },
  { code: `const x = <Text>{ok ? 'a — b' : 'c'}</Text>`, errors: e },
]);
