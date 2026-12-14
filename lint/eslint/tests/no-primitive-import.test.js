const run = require('./helper');
const e = [{ messageId: 'primitive' }];
run('no-primitive-import', [
  `import { colors } from '@/theme'`,
  `import { colors } from '../theme/colors'`,
  `import { x } from './primitives'`,
  `const a = require('../theme')`,
  { code: `import { palette } from './primitives'; import { p } from '../theme/primitives'`, filename: 'src/theme/colors.ts' },
], [
  { code: `import { palette } from '@/theme/primitives'`, errors: e },
  { code: `import { palette } from '../../theme/primitives/palette'`, errors: e },
  { code: `import { palette } from 'theme/primitives'`, errors: e },
  { code: `const p = require('../theme/primitives')`, errors: e },
  { code: `export { palette } from '../theme/primitives'`, errors: e },
  { code: `import { p } from '../theme/primitives'`, filename: 'components/Card.tsx', errors: e },
]);
