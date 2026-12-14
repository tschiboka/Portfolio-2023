# `no-raw-font-size`

A font size must come from the scale, never an absolute length.

```ts
// refused
const BlogStyles = { root: { fontSize: '14px' } }

// accepted
const BlogStyles = { root: { fontSize: Const.FontSize.Body } }
```

## The report

```text
A font size must come from the scale, never an absolute length.
```

## Reading

Only a `fontSize` property is read, and only where its value is an absolute length — `px`, `pt`,
`rem` and the like. A relative value, a token and a `var(--…)` are left alone.

## Where it runs

`common/**/*.{css,scss}`, `src/**/*.{css,scss}`, `common/**/*.styles.ts` and `src/**/*.styles.ts` —
except `common/ux/index.css`, `common/ux/tokens.generated.css` and `src/shared/styles/**`.
