// @ts-check
const noConsoleLogInCatch = require('./rules/no-console-log-in-catch');
const noDivClickBinding = require('./rules/no-div-click-binding');

module.exports = {
  rules: {
    'no-console-log-in-catch': noConsoleLogInCatch,
    'no-div-click-binding': noDivClickBinding,
  },
};
