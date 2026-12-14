# `no-inline-validation-literal`

A validation bound, pattern or comparison comes from a constant.

## The reports

| Written                              | Reported                                            |
| ------------------------------------ | --------------------------------------------------- |
| `.min(3)`, `.max(40)`, `.length(12)` | a validation bound must come from a constant        |
| `.matches(/^[a-z]+$/)`               | a validation pattern must come from `Regexp`        |
| `value > 3` inside `.test()`         | a validation comparison compares against a constant |

```ts
// refused
name: yup.string().min(3)

// accepted
name: yup.string().min(BlogFieldLimits.name.min)
```

## Where it runs

`**/*.schema.ts` under `src`, `common` and `server`.

## Reading

Ownership is by method: `length`, `max` and `min` take their bound as the first argument, `test`
compares inside its callback, and the comparison operators are `<`, `<=`, `>` and `>=`. The numbers
`0` and `1` are identities — presence and a first index — so they are left alone.
