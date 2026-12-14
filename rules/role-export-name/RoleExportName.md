# `role-export-name`

A role file must name its export after its role.

The name is the file's stem, then the token each role contributes, joined — `Contact.schema.ts`
exports `ContactSchema`, and `Visit.queries.spec.utils.ts` exports `VisitQueriesTestUtils`.

## A few rows

| File                   | Export            |
| ---------------------- | ----------------- |
| `Contact.tsx`          | `Contact`         |
| `Contact.schema.ts`    | `ContactSchema`   |
| `Contact.utils.ts`     | `ContactUtils`    |
| `Contact.provider.tsx` | `ContactProvider` |
| `Contact.queries.ts`   | `ContactQueries`  |
| `Contact.mocks.ts`     | `ContactMocks`    |
| `TableSort.utils.tsx`  | `TableSortUtils`  |

The full map is `RoleExportTokenMap` in [`rules/constants.ts`](../constants.ts) — one token per role,
used by this rule and by `role-file-flow`.

## Why

The export is what a consumer types; the file name is what the folder shows. One name means the
import reads as the file, and a role that moved is visible in both places at once.

## Where it runs

`src`, `common` and `server` — except `public/**`, `**/*.d.ts` and
`common/utils/Predicate/Predicate.ts`. A file whose name states no role is not governed.
