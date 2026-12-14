# `no-misnamed-primary-file`

The primary file must be named after its folder.

```text
src/app/Blog/Blog.tsx        ✓
src/app/Blog/index.tsx       ✗
src/app/Blog/Home.tsx        ✗
```

## The report

```text
The primary file must be named after its folder.
```

## Reading

A file whose name carries a role suffix is left alone — this rule reads the primary file, the bare
name. That name must be the folder's; `index.tsx` is no exception, so an entry point inside a feature
folder is renamed to the folder and exported from the barrel.

## Where it runs

`src/**/*.tsx` — except `public/**`, and except a folder listed in `AllowedParentFolders`
([`rules/constants.ts`](../constants.ts)), where the folder groups rather than names.
