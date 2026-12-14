# `no-mixed-import-kind`

An import must carry one kind, never both.

```ts
// refused
import { Blog, type BlogProps } from './Blog'

// accepted
import { Blog } from './Blog'
import type { BlogProps } from './Blog'
```

## The report

```text
An import must carry one kind, never both.
```

## Why

One statement read twice is the cost: the value line and the type line sort into different tiers,
and a reader scanning values never meets a type in the middle of them.

## Where it runs

`src`, `common`, `server` and `rules` — except `public/**` and `**/*.d.ts`.
