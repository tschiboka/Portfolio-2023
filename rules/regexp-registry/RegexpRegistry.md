# `regexp-registry`

Every regular expression lives in `Regexp` — one catalogue, so a second copy is impossible.

```ts
// refused
const isEmail = /^[^@]+@[^@]+$/

// accepted
import { Regexp } from '@common-utils'

const isEmail = Regexp.Email
```

## The reports

| Written                         | Reads                                                                    |
| ------------------------------- | ------------------------------------------------------------------------ |
| `/^[a-z]+$/`, `new RegExp('…')` | A pattern is registered in `Regexp`, never written where it is used      |
| `new RegExp(prefix + suffix)`   | A pattern is built here — register it in `Regexp` and read it from there |

## Why

A pattern written twice drifts, and a pattern written once is testable in one place. The second
report catches the case a literal check cannot: a pattern assembled from parts.

## Where it runs

`src`, `common` and `server` — except `**/*.code.*`, `**/*.spec.*`, `common/ux/Test/**`,
`src/setupTests.ts` and the catalogue itself, `common/utils/Regexp/Regexp.ts`.
