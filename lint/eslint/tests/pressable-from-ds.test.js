const run = require('./helper');
const e = (n = 1) => Array(n).fill({ messageId: 'ds' });
run('pressable-from-ds', [
  `import { View, Text } from 'react-native'`,
  `import { Pressable } from '@/components/ui'`,
  { code: `import { Pressable } from 'react-native'`, filename: 'components/ui/Button.tsx' },
  { code: `import { Pressable } from 'react-native'`, filename: 'src/components/ui/Button.tsx' },
  { code: `import { Pressable } from 'react-native'`, filename: 'src/kit/Button.tsx', settings: { designMd: { componentsDir: 'kit' } } },
], [
  { code: `import { Pressable } from 'react-native'`, errors: e() },
  { code: `import { View, TouchableOpacity, TouchableHighlight } from 'react-native'`, errors: e(2) },
  { code: `import { TouchableWithoutFeedback as T } from 'react-native'`, errors: e() },
  { code: `import { Pressable } from 'react-native'`, filename: 'components/Card.tsx', errors: e() },
  { code: `import { Pressable } from 'react-native'`, filename: 'components/ui/Button.tsx', settings: { designMd: { componentsDir: 'kit' } }, errors: e() },
]);
