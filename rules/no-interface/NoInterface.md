# `no-interface`

No `interface`, except inside an ambient `declare` block, where merging is the point.

## The report

```text
Write a `type` — an `interface` merges declarations, and only an ambient `declare` block needs that.
```

```ts
// refused
interface BlogProps {
    path: string
}

// accepted
type BlogProps = {
    path: string
}

declare global {
    interface Window {
        dataLayer: unknown[]
    }
}
```

## Why

A `type` cannot be reopened, so a shape has one declaration and the compiler says so when a second
appears. An `interface` silently merges.

## Where it runs

`src`, `common`, `server` and `rules` — except `**/*.d.ts`, `**/*.code.{ts,tsx}`, `**/*.generated.ts`
and `rules/dist/**`.
