# `verb-first-name`

A function is named for what it does or returns, verb first — `buildLoginPath`, never `loginPath`.

Read from both places a function is declared: as a const, and as a value keyed on a property.

```ts
// refused
const loginPath = (user: string) => …
const TableSlots = { cornerCell: () => … }

// accepted
const buildLoginPath = (user: string) => …
const TableSlots = { buildCornerCell: () => … }
```

## The report

```text
A function name opens with a verb, or with `to` or `from` where it converts — `buildLoginPath`,
`toUser` — never a bare noun, whether it is declared as a const or keyed on a property. Where the
opening word is already a verb, the gap is in the list: add it to `Verbs` rather than renaming
around it.
```

## What counts as an opening

| Kind               | Words                                                       |
| ------------------ | ----------------------------------------------------------- |
| Verb               | [`Verbs`](./VerbFirstName.constants.ts), around 150 entries |
| Conversion prefix  | `to`, `from`, `as`                                          |
| Handler or wrapper | `on`, `with`                                                |
| Exempt name        | matched whole, never by its opening word — see below        |

## Exempt names

`noop`, `schema`, `customRender`, `predicate`, `fn`, `func`, `mutationFn`, `login`, `status`, `json`,
`value`, `cell`, `variant`, `rowVariant`, `href`.

Each states what the value is rather than what it does, and each is matched as the whole name — so
`login` being exempt never lets `loginPath` pass.

## Left alone

- A name under a PascalCase owner — a class's members, a component's props — where the name is the
  vocabulary rather than an action.
- A getter or a computed key, which names a property rather than a function.

## Where it runs

`src`, `common`, `server` and `rules` — except `**/*.code.{ts,tsx}` and `**/*.demos.{ts,tsx}`.
