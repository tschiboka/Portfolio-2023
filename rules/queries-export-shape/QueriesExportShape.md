# `queries-export-shape`

A queries object exports `use*` leaves, and groups them by sub-resource in PascalCase.

```ts
// refused
export const BlogQueries = {
    getSummary: useGetSummary,
    Users: { useGetUsers }, // a group holds leaves only
}

// accepted
export const BlogQueries = {
    useGet,
    usePost,
    Comments: { useGet, usePost },
}
```

## The reports

| Written                      | Reported                                                       |
| ---------------------------- | -------------------------------------------------------------- |
| `getSummary: useGetSummary`  | A queries leaf must be named `use` followed by the verb        |
| `users: { … }`               | A queries group must be PascalCase and carry no `use` prefix   |
| `Posts: { Comments: { … } }` | A queries group holds leaves only; a group does not nest again |

## Reading

A leaf key is `use` and one verb — `useGet`, `usePost`, `usePut`, `usePatch`, `useDelete` — so a
sub-resource is a group, never a longer leaf name.

## Where it runs

`**/*.queries.ts`.
