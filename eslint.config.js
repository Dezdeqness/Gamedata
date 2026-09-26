const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const expoFlat = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');
const boundaries = require('eslint-plugin-boundaries');
const reactHooks = require('eslint-plugin-react-hooks');

const fsdLayers = ['app', 'pages', 'widgets', 'features', 'entities'];
const lowerLayers = (type) => fsdLayers.slice(fsdLayers.indexOf(type) + 1);
const layerPattern = {
  app: 'apps/mobile',
  pages: 'packages/pages/*',
  widgets: 'packages/widgets/*',
  features: 'packages/features/*',
  entities: 'packages/entities/*',
};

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
  {
    files: [
      'apps/mobile/**/*.{ts,tsx}',
      'packages/pages/**/*.{ts,tsx}',
      'packages/widgets/**/*.{ts,tsx}',
      'packages/features/**/*.{ts,tsx}',
      'packages/entities/**/*.{ts,tsx}',
    ],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { project: './tsconfig.json' } },
      'boundaries/elements': fsdLayers.map((type) => ({
        type,
        pattern: layerPattern[type],
      })),
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: fsdLayers.map((type) => ({
            from: [{ element: { type } }],
            allow: lowerLayers(type).map((to) => ({ to: { element: { type: to } } })),
          })),
        },
      ],
    },
  },
  {
    files: ['packages/**/*.{ts,tsx}'],
    ignores: ['packages/**/__tests__/**'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/exhaustive-deps': [
        'warn',
        { additionalHooks: '(useAsyncData|usePaginatedData)' },
      ],
    },
  },
  {
    files: ['**/*.config.{js,cjs}', 'eslint.config.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  prettier,
);
