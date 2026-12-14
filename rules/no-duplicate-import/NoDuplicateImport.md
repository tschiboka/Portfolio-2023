# `no-duplicate-import`

An import path must be used once per kind.

```ts
// refused
import { Blog } from './Blog'
import { Post } from './Blog'

// accepted
import { Blog, Post } from './Blog'
```

## The report

```text
An import path must be used once per kind.
```

A value import and a type import of the same path do not clash; a named import and a namespace
import of the same path do, because both bind a value.

## Where it runs

`src`, `common`, `server` and `rules` — except `public/**` and `**/*.d.ts`.
