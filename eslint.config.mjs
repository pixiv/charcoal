import pixiv from '@pixiv/eslint-config'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    ignores: [
      '**/dist/',
      '**/node_modules/',
      '**/__snapshots__/',
      '**/.yarn/',
      'public/',
      'dev/',
      'storybook-static/',
      'coverage/',
      '**/.next/',
      'misc/',
      'packages/tailwind-diff/bin/tailwind-diff.js',
      'packages/icon-files/src/',
      'packages/icon-files/v2',
      'packages/icon-files/v2/datauri',
      'packages/icon-files/v1/datauri',
      'packages/icons/react',
      'skills/prepare-figma-design/bin/figma-describe.mjs',
      'packages/icons/css/v2/index.story.tsx',
      'eslint.config.mjs',
      'vitest.*',
      '.storybook',
      'pnpm-lock.yaml',
    ],
  },
  ...pixiv.configs.react,
  {
    settings: {
      react: { version: '18' },
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      'no-console': 'warn',
      'no-undef': 'off',
      'no-constant-condition': 'error',

      // @pixiv/eslint-config migration
      '@typescript-eslint/consistent-type-imports': 'off',
      '@typescript-eslint/no-deprecated': 'off',
      'no-empty-function': ['error', { allow: [] }],
      '@typescript-eslint/adjacent-overload-signatures': 'error',
      '@typescript-eslint/no-inferrable-types': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/prefer-namespace-keyword': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      curly: 'off',
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'off',
    },
  },
  {
    files: [
      'packages/icons-cli/**/*',
      'packages/tailwind-diff/**/*',
      'packages/token-cli/**/*',
    ],
    rules: {
      'no-console': 'off',
    },
  },
])
