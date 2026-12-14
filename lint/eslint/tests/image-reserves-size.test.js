const run = require('./helper');
const e = [{ messageId: 'size' }];
const RN = `import { Image } from 'react-native';\n`;
const EX = `import { Image } from 'expo-image';\n`;
run('image-reserves-size', [
  RN + `const x = <Image source={a} style={{ width: 10, height: 10 }} />`,
  RN + `const x = <Image source={a} style={{ width: '100%', aspectRatio: 1 }} />`,
  EX + `const x = <Image source={a} style={[styles.a, { aspectRatio: 1 }]} />`,
  RN + `const x = <Image source={a} width={1} height={1} />`,
  RN + `const styles = StyleSheet.create({ a: { width: 1, height: 1 } });\nconst x = <Image source={a} style={styles.a} />`,
  RN + `const x = <Image source={a} style={props.style} />`,
  RN + `const x = <Image source={a} style={[styles.a, extra]} />`,
  RN + `const x = <Image source={a} {...rest} />`,
  `import { Image } from '@/components/ui';\nconst x = <Image source={a} />`,
  `const x = <Image source={a} />`,
], [
  { code: RN + `const x = <Image source={a} />`, errors: e },
  { code: EX + `const x = <Image source={a} style={{ width: 10 }} />`, errors: e },
  { code: RN + `const x = <Image source={a} style={{ flex: 1 }} />`, errors: e },
  { code: RN + `const styles = StyleSheet.create({ a: { width: 1 } });\nconst x = <Image source={a} style={styles.a} />`, errors: e },
  { code: RN + `const x = <Image source={a} style={[{ width: 1 }, cond && { opacity: 1 }]} />`, errors: e },
]);
