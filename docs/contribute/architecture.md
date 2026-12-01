# Architecture

This guide explains how the starter-nextjs repository is organized and how the app is built and checked.

## Repository Layout

```text
starter-nextjs/
├── src/app/                 # App Router pages, layouts and styles
├── public/                  # static files served from /
├── tests/                   # Vitest tests and their tsconfig.json
├── .next/                   # build output (not committed)
├── docs/                    # contributor documentation
├── .config/                 # tool configuration (CSpell, Lefthook)
├── .github/                 # CI workflow, Renovate, issue and pull request templates
├── .vscode/                 # shared editor settings
├── commitlint.config.mjs
├── cz.config.mjs
├── eslint.config.mjs
├── next.config.ts
├── prettier.config.mjs
├── package.json
├── pnpm-workspace.yaml      # the dependency catalog and pnpm settings
├── tsconfig.json            # type checking (check/nextjs.json)
└── vitest.config.ts         # tests and coverage
```

## The Famiglio Toolchain

The repository configuration files load the shared packages of the [Famiglio spellbook](https://github.com/famiglio/spellbook):

| File                    | Loads                                        |
| :---------------------- | :------------------------------------------- |
| `eslint.config.mjs`     | `@famiglio/eslint-plugin` (`nextjs`)         |
| `prettier.config.mjs`   | `@famiglio/prettier-config`                  |
| `.config/cspell.yaml`   | `@famiglio/cspell-config`                    |
| `commitlint.config.mjs` | `@famiglio/commitlint-config`                |
| `cz.config.mjs`         | `@famiglio/cz-config`                        |
| `tsconfig.json`         | The presets of `@famiglio/typescript-config` |

These packages share their data through `@famiglio/shared-spells`, so the tools agree with each other: ESLint and CSpell skip the same files, and Commitlint accepts exactly the commit types and scopes that czg offers.

## Build

`pnpm build` runs `next build`, which compiles the app to `.next/`, type-checks it and prerenders the static pages. `pnpm start` serves the build.

The Next.js settings are in [`next.config.ts`](../../next.config.ts). The app turns on Cache Components and Partial Prefetching.

## Dependency Versions

The versions of the dependencies are set once in the `catalog` of [`pnpm-workspace.yaml`](../../pnpm-workspace.yaml). `package.json` refers to them with `catalog:`:

```json
{
  "devDependencies": {
    "eslint": "catalog:"
  }
}
```

Renovate keeps the catalog up to date. Its configuration is in [`.github/renovate.json5`](../../.github/renovate.json5).
