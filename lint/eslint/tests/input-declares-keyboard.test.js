const run = require('./helper');
const e = [{ messageId: 'keyboard' }];
const I = `import { TextInput } from 'react-native';\n`;
run('input-declares-keyboard', [
  I + `const x = <TextInput keyboardType="email-address" />`,
  I + `const x = <TextInput inputMode="numeric" />`,
  I + `const x = <TextInput keyboardType="default" />`,
  I + `const x = <TextInput {...props} />`,
  `import { TextInput } from '@/components/ui';\nconst x = <TextInput />`,
], [
  { code: I + `const x = <TextInput value={v} onChangeText={f} />`, errors: e },
  { code: `import { TextInput as T } from 'react-native';\nconst x = <T placeholder="a" />`, errors: e },
]);
