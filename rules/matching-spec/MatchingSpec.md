# `matching-spec`

A file that carries behaviour must have a spec beside it.

```text
src/app/Blog/Blog.tsx                 needs  src/app/Blog/tests/Blog.spec.tsx
src/app/Blog/Blog.utils.ts            needs  src/app/Blog/tests/Blog.utils.spec.ts
```

## The report

```text
A file that carries behaviour must have a spec beside it. Expected <name>.
```

## Which files owe a spec

| File                                      | Owes                                |
| ----------------------------------------- | ----------------------------------- |
| the primary file — named after its folder | `<base>.spec.<ext>`                 |
| a tested role                             | `<base>.<role>.spec.ts`             |
| a component in a `components/` folder     | the spec of the folder that owns it |

No barrel owes one: an `index.ts` binds nothing of its own.

The tested roles are `handlers`, `options`, `reducer`, `schema`, `selectors`, `states`,
`transformers` and `utils` — the roles that carry behaviour of their own. Everything else is tested
through them, or has nothing to test.

A `components/` file owes no spec of its own: it is covered by the spec of the folder it was
extracted from, named after that folder rather than after itself. `Nav/components/DefaultBurger.tsx`
therefore expects `Nav/tests/Nav.spec.tsx` — the owner's own extension, never the leaf's — and reports
until that spec exists, so a feature cannot escape its spec by extracting its parts.

## Where it runs

`src`, `common` and `server` — except `**/*.d.ts`, `**/tests/**`, `**/*.spec.*` and
`common/ux/Test/**`.
