# `no-raw-color`

A colour must come from the tokens.

```ts
// refused
const BlogStyles = { root: { color: '#1a1a1a' } }

// accepted
const BlogStyles = { root: { color: Const.Color.Text } }
```

```css
/* refused */
.root {
    background: #fff;
}

/* accepted */
.root {
    background: var(--color-surface);
}
```

## The report

```text
A colour must come from the tokens: `Const.Color.*` or `var(--…)` in TS, `var(--…)` or the token
module in CSS and SCSS.
```

## Where it runs

TypeScript and TSX under `src`, `common` and `server`, through the same rule; stylesheets are read by
the style processor. Excluded: `public/**`, `**/*.d.ts`, `**/*.code.ts`, `**/*.generated.ts`,
`src/projects/WordDuelArena/**`, and the three files that define the tokens —
`common/ux/index.css`, `common/ux/tokens.generated.css` and `src/shared/styles/**`.
