// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
// eslint-plugin-boundaries v7 ships CJS types that don't structurally match ESLint's flat-config Plugin type.
const boundaries = /** @type {any} */ (require('eslint-plugin-boundaries'));
// Minimal example plugin illustrating custom TS + Angular template AST rules.
const localRules = require('./tools/eslint-local-rules');

module.exports = defineConfig([
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    plugins: {
      boundaries,
      local: localRules,
    },
    settings: {
      // See docs/Planowanie architektury.md for the layering rules enforced below.
      'import/resolver': {
        typescript: true,
      },
      // Elements classify folders only; individual files are classified below via 'boundaries/files'.
      'boundaries/elements': [
        { type: 'core', pattern: 'src/app/core/**' },
        { type: 'shared', pattern: 'src/app/shared/**' },
        { type: 'feature', pattern: 'src/app/features/*/**', capture: ['feature'] },
      ],
      // A feature's public-api.ts is its only allowed cross-feature entry point.
      'boundaries/files': [
        { category: 'app-shell', pattern: 'src/app/*.ts' },
        { category: 'feature-public', pattern: 'src/app/features/*/public-api.ts', capture: ['feature'] },
      ],
    },
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
      'boundaries/dependencies': [
        'error',
        {
          default: 'allow',
          policies: [
            {
              message: '`shared` must not import `core` or `features` (see docs/Planowanie architektury.md).',
              from: { element: { type: 'shared' } },
              disallow: {
                to: [{ element: { type: ['core', 'feature'] } }, { file: { categories: 'feature-public' } }],
              },
            },
            {
              message: '`core` must not import `features` or the app shell (see docs/Planowanie architektury.md).',
              from: { element: { type: 'core' } },
              disallow: {
                to: [
                  { element: { type: 'feature' } },
                  { file: { categories: ['feature-public', 'app-shell'] } },
                ],
              },
            },
            {
              message: 'Features must not import the app shell directly (see docs/Planowanie architektury.md).',
              from: { element: { type: 'feature' } },
              disallow: { to: [{ file: { categories: 'app-shell' } }] },
            },
            {
              message:
                "Deep imports into another feature's internals are not allowed. Import only that feature's public-api.ts.",
              from: { element: { type: 'feature' } },
              disallow: {
                to: { element: { type: 'feature', captured: { feature: '!{{from.element.captured.feature}}' } } },
              },
            },
            {
              // Override: importing another feature's public-api.ts is fine.
              from: { element: { type: 'feature' } },
              allow: {
                to: {
                  element: { type: 'feature', captured: { feature: '!{{from.element.captured.feature}}' } },
                  file: { categories: 'feature-public' },
                },
              },
            },
          ],
        },
      ],
      'local/no-console-log-in-catch': 'error',
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    plugins: {
      local: localRules,
    },
    rules: {
      'local/no-div-click-binding': 'error',
    },
  },
]);
