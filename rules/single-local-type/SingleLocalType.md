# `single-local-type`

One local type at most — a function declares only its own props, directly above itself.

```ts
// refused — a second type, named for its shape rather than its function
type BlogProps = { path: string }
type BlogHandlers = { … }

// accepted
type BlogProps = { path: string }

export const Blog = ({ path }: BlogProps) => path
```

## The reports

| Site                                                   | Reads                                                                                       |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| a type no function beneath it types                    | A file declares no type of its own — `{{name}}` belongs in `{{home}}`                       |
| a props type whose name is not the function's          | `{{name}}` must be `{{expected}}` — a type takes the name of the function directly below it |
| a props type with anything between it and its function | `{{name}}` must sit directly above the function it types                                    |

## Where it runs

`src`, `common`, `server` and `rules` — except `**/*.d.ts`, `**/*.types.ts`, `**/types.ts`,
`common/types/**`, `**/*.code.*`, `**/*.generated.ts` and `rules/dist/**`. A types file is the home
this rule sends a type to, so it is not read by it.
