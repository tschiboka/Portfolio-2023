# `no-duplicate-export`

A re-export path must be used once per kind.

```ts
// refused
export { Blog } from './Blog'
export { Post } from './Blog'

// accepted
export { Blog, Post } from './Blog'
```

## The report

```text
A re-export path must be used once per kind.
```

Kinds are kept apart — `export { X } from './X'` and `export type { X } from './X'` do not clash,
because they leave as values and as types respectively.

## Where it runs

`src`, `common`, `server` and `rules` — except `public/**` and `**/*.d.ts`.
