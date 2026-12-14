'use strict';
const { RuleTester } = require('eslint');
const { describe, it } = require('node:test');

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});

module.exports = function run(id, valid, invalid) {
  tester.run(id, require(`../rules/${id}`), { valid, invalid });
};
