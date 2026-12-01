import { defineConfig } from 'eslint/config';
import famiglio from '@famiglio/eslint-plugin';

export default defineConfig([
  famiglio.configs.nextjs,
  {
    files: ['**/*.css'],
    rules: {
      // next/font defines the font variables at runtime.
      'css/no-invalid-properties': ['error', { allowUnknownVariables: true }],
      // `text-wrap: balance` is a progressive enhancement.
      'css/use-baseline': [
        'error',
        { allowPropertyValues: { 'text-wrap': ['balance'] } },
      ],
    },
  },
]);
