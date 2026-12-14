# `exactly-one-export`

A role file exports exactly one thing.

A file that names a role in its suffix is a role file, and a role file is one declaration: the role.
Anything else in it is either a second role wearing the same name, or a helper that belongs in a
file of its own.

## The report

```text
A file with the role <role> must export exactly one thing.
Got <n>, expected 1.
```

## What counts

| Export                    | Counts                    |
| ------------------------- | ------------------------- |
| `export const X = …`      | one per declarator        |
| `export function X() {}`  | one                       |
| `export type X = …`       | one                       |
| `export { a, b }`         | one per specifier         |
| `export * as ns from '…'` | one                       |
| `export default …`        | one                       |
| `export * from '…'`       | none — it names no export |

## Which files it governs

A file that names a role in its suffix is a role file, and a role file is one declaration: the role.
Anything else in it is either a second role wearing the same name, or a helper that belongs in a
file of its own.

A file named after its folder — a component, a screen, a builder — names a subject of its own, and
answers for that subject alone. `RequestBuilder.ts` returns a request builder, so a second export
beside it is a helper that belongs in `RequestBuilder.utils.ts`. The same goes for a props type:
`BlogProps` is declared beside its component, never exported from it.

The test is **whether one of the file's exports is named for the file itself** — `RequestBuilder` in
`RequestBuilder.ts`, `BlogUtils` in `Blog.utils.ts`. A file that names no such subject is a bag of
functions rather than a role file, and a bag may hold as many as it likes:
`Predicate.ts` exports 39 predicates and is correct.

## Where it runs

`src`, `common` and `server` — except `public/**`.

The role is the last suffix segment, so `a.spec.utils.ts` is read as `utils`. Only the roles in
`SingleExportRoles` ([`rules/constants.ts`](../constants.ts)) are governed; `spec` is not one of
them, so a spec file may export as many cases as it likes.
