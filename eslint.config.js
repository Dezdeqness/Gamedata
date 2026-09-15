const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const expoFlat = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');

module.exports = tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/.expo/**',
      '**/dist/**',
      '**/*.hbc',
      'apps/*/ios/**',
      'apps/*/android/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ['apps/mobile/**/*.{ts,tsx,js,jsx}'], extends: [expoFlat] },
  // Конфиг-файлы монорепо — CommonJS (require / module.exports)
  {
    files: ['**/*.config.{js,cjs}', 'eslint.config.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  prettier,
);
