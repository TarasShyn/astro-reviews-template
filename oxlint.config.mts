export default {
  categories: { correctness: 'error' },
  options: { typeAware: true, reportUnusedDisableDirectives: 'warn' },
  env: { builtin: true, browser: true },
  ignorePatterns: ['dist/**', '.astro/**', '.wrangler/**'],
  rules: {
    'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
    'typescript/consistent-type-imports': 'error',
  },
};
