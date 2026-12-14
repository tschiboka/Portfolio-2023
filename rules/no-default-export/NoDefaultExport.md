# `no-default-export`

A module must not export a default.

```ts
// refused
export default Blog
export { Blog as default }

// accepted
export { Blog }
```

## Why

The name is lost at the import site, so the reader learns it from the importer's choice rather than
the file's. Every export is named instead.

## Where it runs

`src`, `common`, `server` and `rules` — except `public/**` and `**/*.d.ts`.
