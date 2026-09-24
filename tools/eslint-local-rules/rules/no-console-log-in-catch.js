// @ts-check
/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow console.log as the only handling inside a catch block (swallowed errors).',
    },
    schema: [],
    messages: {
      swallowed: 'Do not just console.log() a caught error — handle or rethrow it.',
    },
  },
  create(context) {
    return {
      // 3-level AST pattern: CatchClause > BlockStatement (descendant) CallExpression(console.log)
      'CatchClause > BlockStatement CallExpression[callee.object.name="console"][callee.property.name="log"]'(node) {
        context.report({ node, messageId: 'swallowed' });
      },
    };
  },
};
