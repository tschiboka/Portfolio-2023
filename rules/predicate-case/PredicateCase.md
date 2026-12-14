# `predicate-case`

An exact predicate case calls `Predicate` instead of restating it.

```ts
// refused
if (rows.length === 0) return
if (typeof value === 'string') return
if (value !== null) return
if (Array.isArray(value)) return

// accepted
if (isEmpty(rows)) return
if (isString(value)) return
if (isDefined(value)) return
if (isArray(value)) return
```

## The reports

| Written                                           | Reported                                                                                  |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `.length === 0`, `.length > 0`                    | A collection is tested with `isEmpty` or `isNonEmpty`                                     |
| `typeof value === 'string'` and its five siblings | A type is tested with a `Predicate` guard, never with `typeof`                            |
| `value === null`, `value !== undefined`           | An absence is tested with `isDefined`, `isNull`, `isUndefined` or `isNullish`             |
| `value instanceof Date`                           | An instance is tested with `isDate`, `isError`, `isRegExp`, `isPromise` or `isInstanceOf` |
| `Array.isArray(value)`                            | A collection is tested with `isArray`                                                     |
| `Boolean(value)`                                  | A truthy test is written `isTruthy` or `isFalsy`                                          |

## Where it runs

`src`, `common`, `server` and `rules` — except `**/*.code.{ts,tsx}` and `common/utils/Predicate/**`,
which is where the guards are declared.
