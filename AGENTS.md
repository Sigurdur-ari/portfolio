# Portfolio — Agent guide

## Next.js 16 breaking changes

All Request APIs are fully async (`params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` are Promises).  
`middleware.ts` → `proxy.ts` (export `proxy`, runtime is `nodejs`).  
`next lint` removed — use `eslint`.  
`cacheLife`/`cacheTag` are stable (no `unstable_`).  
`revalidateTag('tag', 'max')` requires 2nd arg.  
`use cache` directive (not `unstable_cache`).  
Turbopack is default (no `--turbopack` flag). No `src/` dir — code in `app/`.

## Tailwind CSS v4

`@import "tailwindcss"` (not `@tailwind`). Theme via `@theme` in CSS (no `tailwind.config.js`).  
PostCSS plugin: `@tailwindcss/postcss`.

## Project

Personal portfolio for Sigurður. `@/*` maps to root. ESLint flat config. No tests. No env files committed.

## Commands

```
npm run dev    # dev
npm run build  # build
npm run lint   # eslint (no args)
```

## Rules

No unnecessary dependencies. Run lint before completing tasks.
