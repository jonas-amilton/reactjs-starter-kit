import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import eslintConfigPrettier from 'eslint-config-prettier'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/*/*', '@/features/*/**'],
              message:
                'Import from the feature public barrel (@/features/<name>) instead of internal files.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features',
                '@/features/*',
                '@/features/**',
                '../features',
                '../features/**',
                '../**/features',
                '../**/features/**',
                '@/app',
                '@/app/*',
                '@/app/**',
                '../app',
                '../app/**',
                '../**/app',
                '../**/app/**',
              ],
              message: 'shared/ cannot import from features/ or app/.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/*/*',
                '@/features/*/**',
                '@/app',
                '@/app/*',
                '@/app/**',
                '../app',
                '../app/**',
                '../**/app',
                '../**/app/**',
              ],
              message:
                'features/ cannot import from app/ or deep internals of another feature.',
            },
          ],
        },
      ],
    },
  },
  eslintConfigPrettier,
])
