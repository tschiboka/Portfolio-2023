# `resolver-in-schema`

A schema file exports its own bound resolver.

```ts
// Blog.schema.ts
export const BlogSchema = {
    schema: yup.object({ … }),
    resolver: yupResolver(schema),
}
```

```ts
// refused — the component builds the resolver it should be handed
const resolver = yupResolver(BlogSchema.schema)
```

## The reports

| Site                                           | Reads                                                                                        |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------- |
| a `.schema.ts` with no `yupResolver(…)`        | A schema file must export its own resolver, so a component reads one instead of building one |
| a `yupResolver(…)` outside its own schema file | A resolver belongs in the schema file it validates, never in the component that reads it     |

## Where it runs

`src/**/*.tsx` and `src/**/*.schema.ts`.
