const run = require('./helper');
const e = [{ messageId: 'emoji' }];
run('no-emoji-in-ui', [
  `const x = <Text>Hello world</Text>`,
  `const x = <Text>Price: 5 © 2024 ™ → next</Text>`,
  `const x = <Text>{label}</Text>`,
  `const x = <View testID="🎉" />`,
  `const s = 'done 🎉'`,
], [
  { code: `const x = <Text>Nice 🎉</Text>`, errors: e },
  { code: `const x = <Text>{'🔥'}</Text>`, errors: e },
  { code: 'const x = <Text>{`ok ✅`}</Text>', errors: e },
  { code: `const x = <Text>{ok ? '🙂' : 'No'}</Text>`, errors: e },
  { code: `const x = <Text>❤️ you</Text>`, errors: e },
]);
