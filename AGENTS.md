# Portfolio — Agent guide

## Next.js 16 (this is NOT the version you know)

Read `node_modules/next/dist/docs/` before writing code. Heed deprecation notices.

Key breaking changes from v15 that will trip you up:

- **All Request APIs are fully async** — `params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` are Promises. No sync fallback.
- **`middleware.ts` → `proxy.ts`** — rename file and export to `proxy`. Runtime is `nodejs` only (no `edge`).
- **`next lint` removed** — use `eslint` directly (already in `package.json` scripts).
- **`cacheLife`/`cacheTag` are stable** — no `unstable_` prefix.
- **`revalidateTag` requires 2nd arg** — e.g. `revalidateTag('posts', 'max')`.
- **`use cache` directive** (not `unstable_cache`).
- **Turbopack is default** — no `--turbopack` flag. Opt out with `--webpack`.
- **Concurrent dev/build dirs** — dev outputs to `.next/dev`.
- **No `src/` directory** — app code is at root `app/`.

## Tailwind CSS v4

- Uses `@import "tailwindcss"` in CSS (not legacy `@tailwind` directives).
- Theme config goes in CSS via `@theme` (no `tailwind.config.js`).
- PostCSS plugin is `@tailwindcss/postcss` (not `tailwindcss`).

## Project structure

- `@/*` path alias maps to project root.
- ESLint flat config in `eslint.config.mjs`.
- **No test setup** — no test framework, no CI.
- No env files committed (`.env*` in `.gitignore`).

## Commands

```sh
npm run dev      # next dev
npm run build    # next build
npm run lint     # eslint (no args — flat config picks up everything)
```

## Purpose

Personal portfolio website for Sigurður.

## Technology

- Next.js
- TypeScript
- Tailwind CSS

## Rules

- Explain major architectural decisions.
- Prefer simple solutions.
- Do not add dependencies unless necessary.
- Use TypeScript strictly.
- Keep components reusable.

## Before coding

Always explain:

1. What files will change.
2. Why they need to change.
3. Alternative approaches.

## Testing

Run linting before completing tasks.
