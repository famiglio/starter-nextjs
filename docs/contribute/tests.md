# Tests

This guide explains how to run the tests, how they are configured, and how to write new ones. The app is tested with [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/).

## Run the Tests

Run the tests once:

```bash
pnpm test
```

Run the tests in watch mode while you work. Vitest runs the tests again when a file changes:

```bash
pnpm test:watch
```

Run one test file only. Pass a file name filter after the script name:

```bash
pnpm test page
```

Write a coverage report to `coverage/` (open `coverage/index.html` in a browser):

```bash
pnpm test:coverage
```

No Git hook runs the tests. CI runs them on every pull request and every push to `main` (see below), so run `pnpm test` before you push.

## Continuous Integration

The [Code Quality, Tests, and Build](../../.github/workflows/code-quality-and-tests.yml) workflow runs on every pull request and on every push to `main`. After `pnpm install --frozen-lockfile` and `pnpm build`, it checks the commit messages of the pull request with Commitlint, then runs `pnpm lint:workspace`, `pnpm fmt:check`, `pnpm lint:spelling`, `pnpm lint:types` and `pnpm test`, each as a separate step, so the failing check is easy to find.

## Configuration

- [`vitest.config.ts`](../../vitest.config.ts) runs the files in `tests/` that end with `.test.ts` or `.test.tsx` in a jsdom environment, and restores mocks and environment variables after each test (`restoreMocks`, `unstubEnvs`).
- The React plugin compiles JSX, and `resolve.tsconfigPaths` resolves the `@/*` alias of `tsconfig.json`.
- The coverage report covers the files in `src/`, with the V8 provider.
- [`tests/tsconfig.json`](../../tests/tsconfig.json) type-checks the tests with the `check/nextjs.json` and `test/vitest.json` presets of `@famiglio/typescript-config`.

## Write Tests

- Every new feature, component or bug fix must have tests.
- Put the tests in the `tests/` folder, not next to the source files: Next.js would otherwise treat them as part of the app.
- Name each test file after the module that it tests, for example `tests/page.test.tsx` for `src/app/page.tsx`. Put shared helpers in a file without `.test`, such as `tests/helpers.tsx`.
- Name the top-level `describe` block after the component or function under test, and call `cleanup()` after each test:

  ```tsx
  import { cleanup, render, screen } from '@testing-library/react';
  import { afterEach, describe, expect, it } from 'vitest';

  import Home from '@/app/page';

  afterEach(() => {
    cleanup();
  });

  describe('Home', () => {
    it('renders the main heading', () => {
      render(<Home />);
      expect(screen.getByRole('heading', { level: 1 })).toBeDefined();
    });
  });
  ```

- Import the Vitest functions explicitly. Globals are not enabled.
- Vitest cannot render `async` Server Components. Test them with end-to-end tests, and test synchronous Server and Client Components with Vitest.
- Test files follow the same lint rules as the source code.
