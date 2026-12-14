# `alias-shape`

A written type shape names the generic that already says it.

The generic is defined once in [`common/utils/Generics`](../../common/utils/Generics); a file that
spells the same shape out has a second definition of it.

## The reports

| Written instead        | Refused                                                |
| ---------------------- | ------------------------------------------------------ |
| `Nil`                  | `null \| undefined`                                    |
| `Optional<T>`          | `T \| undefined`                                       |
| `Nullable<T>`          | `T \| null`                                            |
| `Nullish`              | the four absences spelled out                          |
| `Arrayable<T>`         | `T \| T[]`                                             |
| `ReadonlyArrayable<T>` | `T \| readonly T[]`                                    |
| `Awaitable<T>`         | `T \| Promise<T>`                                      |
| `Primitive`            | the five primitives spelled out                        |
| `Sortable`             | the five primitives and `Date` spelled out             |
| `Falsy`                | the five falsy literals spelled out                    |
| `Dictionary<T>`        | `Record<string, T>`                                    |
| `AnyObject`            | `Record<PropertyKey, unknown>`                         |
| `EmptyObject`          | `Record<never, never>`                                 |
| `Key<T>`               | `Extract<keyof T, string>`                             |
| `Defined<T>`           | `Exclude<T, Nil>`, `NonNullable<T>`                    |
| `Truthy<T>`            | `Exclude<T, Falsy>`                                    |
| `VoidFunction`         | `() => void`                                           |
| `AnyFunction`          | `(...args: any[]) => any`                              |
| `AsyncFunction`        | `(...args: any[]) => Promise<any>`                     |
| `Predicate<T>`         | `(value: T) => boolean`                                |
| `TypeGuard<T, S>`      | `(value: T) => value is S`                             |
| `Merge<A, B>`          | `Omit<A, keyof B> & B`                                 |
| `PartialBy<T, K>`      | `Omit<T, K> & Partial<Pick<T, K>>`                     |
| `RequiredBy<T, K>`     | `Omit<T, K> & Required<Pick<T, K>>`                    |
| `ValueOf<T>`           | `T[keyof T]`                                           |
| `NonEmptyArray<T>`     | `[T, ...T[]]`                                          |
| `Emptiable`            | the four members spelled out                           |
| `WithoutId<T>`         | `Omit<T, '_id'>`                                       |
| `Brand<T, Name>`       | `T & { readonly __brand: Name }`                       |
| `AtLeastOne<T>`        | `Partial<T> & { [K in keyof T]: Pick<T, K> }[keyof T]` |
| `OptionalKeys<T>`      | a mapped `keyof` over `unknown`                        |
| `RequiredKeys<T>`      | `Exclude<keyof T, OptionalKeys<T>>`                    |
| `KeysOfType<T, V>`     | a mapped conditional indexed by `keyof T`              |

## Where it runs

`src`, `common`, `server` and `rules` — except `**/*.code.{ts,tsx}` and `common/utils/Generics/**`,
which is where the generics are declared.

## Reading

Matching is structural, not textual: the rule reads the type the parser built, so member order,
aliasing and line breaks make no difference.
