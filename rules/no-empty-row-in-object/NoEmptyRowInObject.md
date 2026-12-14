# `no-empty-row-in-object`

An object must not contain an empty row between its properties.

```ts
// refused
const BlogStyles = {
    root: {},

    body: {},
}

// accepted
const BlogStyles = {
    root: {},
    body: {},
}
```

## The report

```text
An object must not contain an empty row between its properties.
```

Reported against the property that follows the gap, so the message points at what to pull up.

## Where it runs

`**/*.{ts,tsx}`.
