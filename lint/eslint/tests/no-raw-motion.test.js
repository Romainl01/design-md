const run = require('./helper');
const d = [{ messageId: 'duration' }];
const z = [{ messageId: 'easing' }];
run('no-raw-motion', [
  `withTiming(x, { duration: motion.fast })`,
  `withTiming(x, { duration: 0 })`,
  `withTiming(x, { easing: easings.standard })`,
  `const E = Other.linear`,
  { code: `withTiming(x, { duration: 200, easing: Easing.out(Easing.quad) })`, filename: 'src/theme/motion.ts' },
], [
  { code: `withTiming(x, { duration: 300 })`, errors: d },
  { code: `Animated.timing(v, { toValue: 1, duration: 250, useNativeDriver: true })`, errors: d },
  { code: `const e = Easing.bezier(0.2, 0, 0, 1)`, errors: z },
  { code: `const e = Easing.out(Easing.quad)`, errors: z },
  { code: `withTiming(x, { easing: Easing.linear })`, errors: z },
  { code: `withTiming(x, { duration: 100, easing: Easing.inOut(Easing.ease) })`, errors: [d[0], z[0]] },
]);
