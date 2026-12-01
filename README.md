# starter-nextjs

Starter template for Next.js apps, set up with the
[Famiglio](https://github.com/famiglio/spellbook) toolchain.

## What you get

- **Next.js**: the App Router in `src/app/`, with React 19 and TypeScript,
  type-checked with the `@famiglio/typescript-config` presets.
- **Linting**: ESLint with the `nextjs` configuration of
  `@famiglio/eslint-plugin`, Prettier with `@famiglio/prettier-config`, and
  spell checking with CSpell.
- **Tests**: Vitest and React Testing Library in jsdom, with V8 coverage
  reports.
- **Commits**: Conventional Commits, checked by Commitlint. Write commit
  messages with the czg prompt.
- **Git hooks**: Lefthook fixes and checks the staged files before each commit,
  and checks the commit message.

## Requirements

- Node.js 26 or later (see `.nvmrc`)
- pnpm 12

## Use this template

1. Select **Use this template** on GitHub, or clone the repository.
2. In `package.json`, change `name`, `description`, `homepage`, `bugs`,
   `repository` and `author`.
3. Replace the repository, app name and contact email in the documentation
   and in this README. This command lists every file that still mentions them:

   ```sh
   grep -rlE 'famiglio/starter-nextjs|starter-nextjs|info@dcdavidev\.me' \
     README.md docs .github
   ```

4. On GitHub, turn on **Private vulnerability reporting** (Settings → Advanced
   Security), which [`docs/SECURITY.md`](./docs/SECURITY.md) points to, and
   install the [Renovate app](https://github.com/apps/renovate).
5. Install the dependencies. This also installs the Git hooks:

   ```sh
   pnpm install
   ```

6. Start the development server and open <http://localhost:3000>:

   ```sh
   pnpm dev
   ```

7. Write your pages in `src/app/` and your tests in `tests/`.

## Scripts

| Script               | What it does                                           |
| -------------------- | ------------------------------------------------------ |
| `pnpm dev`           | Start the development server.                          |
| `pnpm build`         | Build the app for production.                          |
| `pnpm start`         | Serve the production build.                            |
| `pnpm test`          | Run the tests once.                                    |
| `pnpm test:watch`    | Run the tests in watch mode.                           |
| `pnpm test:coverage` | Run the tests and write a coverage report.             |
| `pnpm lint`          | Check spelling, lint rules, formatting and types.      |
| `pnpm lint:fix`      | Fix lint and formatting problems, then check the rest. |
| `pnpm fmt`           | Format all files with Prettier.                        |
| `pnpm commit`        | Write a Conventional Commits message with czg.         |

## Project layout

```text
.
├── .config/           CSpell and Lefthook configuration
├── public/            Static files
├── src/app/           App Router pages, layouts and styles
├── tests/             Vitest tests and their tsconfig.json
├── next.config.ts     Next.js configuration
├── tsconfig.json      Type checking
└── vitest.config.ts   Test and coverage configuration
```

## Contributing

Read the [contributing guide](./docs/CONTRIBUTING.md) before you open a pull
request, and follow the [code of conduct](./docs/CODE_OF_CONDUCT.md). Report
vulnerabilities privately, as described in the
[security policy](./docs/SECURITY.md).

## License

[MIT](./LICENSE)
