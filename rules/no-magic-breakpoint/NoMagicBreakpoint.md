# `no-magic-breakpoint`

A media query width must come from `Const.Breakpoint`.

```css
/* refused */
@media (min-width: 900px) { … }

/* accepted */
@media (min-width: var(--breakpoint-lg)) { … }
```

## The report

```text
A media query width must come from Const.Breakpoint.
```

## Reading

The stylesheet is read through the style processor, which marks each `@media` as a property. The
query's widths are then checked one by one, and a token width passes — the literal inside the token
definition is not re-read here.

## Where it runs

`common/**/*.css` and `src/**/*.{css,scss}` — except `common/ux/index.css`,
`common/ux/tokens.generated.css` and `src/shared/styles/**`, which define the tokens.
