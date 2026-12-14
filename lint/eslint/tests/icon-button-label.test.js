const run = require('./helper');
const e = [{ messageId: 'label' }];
run('icon-button-label', [
  `const x = <Pressable><Text>Save</Text></Pressable>`,
  `const x = <Pressable>Save</Pressable>`,
  `const x = <Pressable accessibilityLabel="Close"><Icon name="x" /></Pressable>`,
  `const x = <Pressable aria-label="Close"><Icon name="x" /></Pressable>`,
  `const x = <TouchableOpacity><Icon /><Label /></TouchableOpacity>`,
  `const x = <Pressable>{label}</Pressable>`,
  `const x = <Pressable>{({ pressed }) => <Icon />}</Pressable>`,
  `const x = <Pressable {...props}><Icon /></Pressable>`,
  `const x = <Pressable onPress={close} />`,
  `const x = <Pressable><View><AppText>Hi</AppText></View></Pressable>`,
], [
  { code: `const x = <Pressable onPress={f}><Icon name="x" /></Pressable>`, errors: e },
  { code: `const x = <TouchableOpacity><Ionicons name="x" /></TouchableOpacity>`, errors: e },
  { code: `const x = <Pressable><View><Image source={a} /></View></Pressable>`, errors: e },
]);
