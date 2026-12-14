const run = require('./helper');
const e = [{ messageId: 'spinner' }];
run('no-bare-spinner', [
  `import { View } from 'react-native'`,
  `import { ActivityIndicator } from '@/components/ui'`,
  { code: `import { ActivityIndicator } from 'react-native'`, filename: 'components/ui/Spinner.tsx' },
], [
  { code: `import { ActivityIndicator } from 'react-native'`, errors: e },
  { code: `import { View, ActivityIndicator as A } from 'react-native'`, errors: e },
  { code: `import { ActivityIndicator } from 'react-native'`, filename: 'components/Card.tsx', errors: e },
]);
