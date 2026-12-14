# `no-raw-zindex`

A z-index must come from a layer.

```ts
// refused
const BlogStyles = { overlay: { zIndex: 30 } }

// accepted
const BlogStyles = { overlay: { zIndex: Const.ZIndex.Overlay } }
```

```css
/* refused */
.overlay {
    z-index: 30;
}

/* accepted */
.overlay {
    z-index: var(--z-overlay);
}
```

## The report

```text
A z-index must come from a layer: `Const.ZIndex.<layer>` in TS, `var(--z-<layer>)` in CSS and SCSS.
```

## Reading

The property is `zIndex` in a TS styles object and `z-index` in a stylesheet, where the value must
open with `--z-` and name a declared layer. One ordering serves the app, so a literal is either
already a token or a second ordering.

## Where it runs

`src`, `common` and `server` TypeScript and TSX — except `public/**`, `**/*.d.ts` and
`**/*.code.ts`; stylesheets arrive through the style processor.
