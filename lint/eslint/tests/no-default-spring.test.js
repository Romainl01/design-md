const run = require('./helper');
run('no-default-spring', [
  `withSpring(x, springs.snappy)`,
  `withSpring(x, { damping: 20 })`,
  `entering.damping(20)`,
  `LayoutAnimation.Presets.easeInEaseOut`,
  { code: `withSpring(x)`, filename: 'src/theme/motion.ts' },
], [
  { code: `withSpring(x)`, errors: [{ messageId: 'config' }] },
  { code: `Reanimated.withSpring(1)`, errors: [{ messageId: 'config' }] },
  { code: `FadeIn.springify()`, errors: [{ messageId: 'springify' }] },
  { code: `FadeIn.duration(1).springify().damping(1)`, errors: [{ messageId: 'springify' }] },
  { code: `LayoutAnimation.configureNext(LayoutAnimation.Presets.spring)`, errors: [{ messageId: 'preset' }] },
]);
