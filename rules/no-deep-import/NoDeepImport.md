# `no-deep-import`

A folder is entered through its barrel, never past it.

```ts
// refused
import { getLeafName } from '../../common/utils/Paths/getLeafName'

// accepted
import { getLeafName } from '@common-utils'
```

## The report

```text
A folder is entered through its barrel, never past it. Import "<barrel>" instead.
```

## Autofix

The specifier is rewritten to the barrel path. The fix is textual and unconditional — a barrel that
does not export the name is the compiler's report, not this rule's.

## Where it runs

`src`, `common` and `server` — except `**/*.d.ts`, `**/*.code.*` and `**/tests/**`.

A spec reaches a file by path, because it tests that file.
