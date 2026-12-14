# `no-react-namespace`

No `React` binding — a React export is imported by name, never through the namespace.

```tsx
// refused
import React from 'react'

const Blog = () => <React.Fragment />

// accepted
import { Fragment } from 'react'

const Blog = () => <Fragment />
```

## The reports

| Site                        | Reads                                                                                    |
| --------------------------- | ---------------------------------------------------------------------------------------- |
| `import React from 'react'` | JSX compiles without a binding under `jsx: react-jsx`, so the export is imported by name |
| `React.FormEvent`           | Import `FormEvent` by name — `React` is never bound                                      |

## Why

`jsx: react-jsx` puts the factory in the compiler's hands, so the binding earns nothing and the
namespace makes every type a second lookup.

## Where it runs

`src`, `common` and `server` — except `**/*.d.ts`.
