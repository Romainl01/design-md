const run = require('./helper');
const e = [{ messageId: 'small' }];
run('touch-target', [
  `const x = <Pressable style={{ width: 44, height: 44 }} />`,
  `const x = <Pressable style={{ width: 32, height: 32 }} hitSlop={8} />`,
  `const x = <Pressable style={{ width: size, height: size }} />`,
  `const x = <Pressable style={{ padding: 4 }} />`,
  `const x = <View style={{ width: 20, height: 20 }} />`,
  `const x = <Pressable {...p} style={{ width: 20 }} />`,
], [
  { code: `const x = <Pressable style={{ width: 32, height: 32 }} />`, errors: e },
  { code: `const x = <TouchableOpacity style={[a, { height: 40 }]} />`, errors: e },
  { code: `const styles = StyleSheet.create({ b: { width: 24, height: 24 } });\nconst x = <Pressable style={styles.b} />`, errors: e },
  { code: `const x = <Pressable style={({ pressed }) => [{ width: 20, opacity: pressed ? 0.5 : 1 }]} />`, errors: e },
]);
