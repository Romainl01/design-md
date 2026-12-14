const run = require('./helper');
const l = (prop) => ({ messageId: 'layout', data: { prop } });
run('animate-transform-opacity', [
  `useAnimatedStyle(() => ({ opacity: o.value, transform: [{ scale: s.value }] }))`,
  `useAnimatedStyle(() => { return { opacity: o.value } })`,
  `const s = { width: 10 }`,
  `useAnimatedStyle(() => { const f = () => ({ width: 1 }); return { opacity: f() } })`,
  `useAnimatedStyle(() => base)`,
], [
  { code: `useAnimatedStyle(() => ({ width: w.value }))`, errors: [l('width')] },
  { code: `useAnimatedStyle(() => { return { height: withTiming(h.value), opacity: 1 } })`, errors: [l('height')] },
  { code: `useAnimatedStyle(function () { return { top: t.value, marginLeft: m.value } })`, errors: [l('top'), l('marginLeft')] },
  { code: `Reanimated.useAnimatedStyle(() => { if (a) { return { paddingTop: 1 } } return { left: 2 } })`, errors: [l('paddingTop'), l('left')] },
]);
