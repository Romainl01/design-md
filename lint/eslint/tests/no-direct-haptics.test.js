const run = require('./helper');
const e = [{ messageId: 'haptics' }];
run('no-direct-haptics', [
  `import { haptics } from '@/theme'`,
  `import * as X from 'expo-image'`,
  { code: `import * as Haptics from 'expo-haptics'`, filename: 'src/theme/haptics.ts' },
], [
  { code: `import * as Haptics from 'expo-haptics'`, errors: e },
  { code: `import { impactAsync } from 'expo-haptics'`, errors: e },
  { code: `import ReactNativeHapticFeedback from 'react-native-haptic-feedback'`, errors: e },
  { code: `const H = require('expo-haptics')`, errors: e },
  { code: `const H = await import('expo-haptics')`, errors: e },
]);
