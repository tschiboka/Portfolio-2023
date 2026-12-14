# `no-loop-statement`

No `for` or `while` loop — `map`, `filter`, `reduce`, or `forEach` for a side effect.

```ts
// refused
for (const row of rows) {
    collect(row)
}

// accepted
rows.forEach((row) => collect(row))
```

## The report

```text
A collection is walked with `map`, `filter` or `reduce` — `forEach` only for a side effect.
```

## Why

A loop states how the walk happens; a combinator states what the walk is for. The builder form also
carries no mutable accumulator, which is the thing a loop most often hides.

## Where it runs

`**/*.{ts,tsx}` — except `**/*.code.{ts,tsx}`.
