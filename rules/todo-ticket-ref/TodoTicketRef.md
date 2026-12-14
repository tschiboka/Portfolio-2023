# `todo-ticket-ref`

A TODO opens with a ticket reference, and that ticket has a document.

```ts
// refused
// TODO: decide the shape

// accepted
// TODO: [0009] - decide the shape
// TODO: [ABC-0009] - decide the shape
```

## The reports

| Written                        | Reads                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `// TODO: decide the shape`    | A TODO opens with its reference — `TODO: [0009] - what remains`, never with the note first |
| `// TODO: [abc-1]`             | A TODO reference is `[0009]` or `[ABC-0009]` — 1 to 3 capitals, a dash, then 1 to 6 digits |
| `// TODO: [9999]`, no document | A TODO reference must name a document that exists in `docs/`                               |

## Where it runs

`**/*.{ts,tsx}` — except `**/*.code.{ts,tsx}` and `rules/**`.

## Reading

The word is bounded, so a `TODOS` heading is left alone; the reference may follow a colon or not.
