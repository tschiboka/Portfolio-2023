# `no-braced-arrow-body`

An arrow body takes braces only when it holds more than one statement.

## The report

```text
An arrow body holding a single statement takes no braces.
```

```ts
// refused
const getLeaf = (name: string) => {
    return name.split('.').pop()
}

// accepted
const getLeaf = (name: string) => name.split('.').pop()
```

## Autofix

The rule fixes itself, replacing the block with its one statement — unless:

- the arrow is annotated `: void`, where the braces are what discard the value;
- the block carries a comment, which the fix would drop.

## Where it runs

`**/*.{ts,tsx}` — except `**/*.code.{ts,tsx}`, which holds source shown to the reader rather than
source the compiler reads.
