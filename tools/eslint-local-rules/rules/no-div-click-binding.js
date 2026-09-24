// @ts-check
/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow binding (click) directly on a <div> — use a <button> or add keyboard support.',
    },
    schema: [],
    messages: {
      divClick: 'Non-interactive <div> should not bind (click) directly — use <button> instead.',
    },
  },
  create(context) {
    return {
      // 2-level AST pattern: Element[name="div"] > BoundEvent[name="click"]
      'Element[name="div"] > BoundEvent[name="click"]'(node) {
        context.report({ node, messageId: 'divClick' });
      },
    };
  },
};
