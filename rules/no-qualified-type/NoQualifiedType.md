# `no-qualified-type`

A type must be imported, not reached through a namespace.

```ts
// refused
const handle = (event: React.FormEvent) => event.preventDefault()

// accepted
import type { FormEvent } from 'react'

const handle = (event: FormEvent) => event.preventDefault()
```

## The report

```text
A type must be imported, not reached through a namespace.
```

## Reading

Reported once per chain, so `A.B.C` is one report at the root. A name inside `typeof` is a value
query and one inside `import('…')` already names its module, so neither is a type reached through a
binding. A class's `extends` clause names the superclass value, so it is left alone; an `implements`
clause names a type, so it is not.

## Where it runs

`**/*.{ts,tsx}`.
