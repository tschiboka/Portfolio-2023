# `no-ad-hoc-file-suffix`

A file must not have an ad-hoc suffix.

A suffix is ad hoc when it is a word someone chose — `Blog.helpers.ts`, `Blog.copy.ts` — rather than a
role the structure names. The role is what decides where the code belongs; a made-up one decides
nothing.

## Legal shapes

```text
a.ts                    extension only
a.utils.ts              role
a.queries.mocks.ts      role.role
a.spec.utils.mocks.ts   spec.role.role
a.utils.mocks.spec.ts   role.role.spec
a.queries.spec.utils.ts role.spec.role
a.renderers.spec.tsx    <any word>.spec
a.spec.renderers.tsx    spec.<any word>
```

## Bare names

`index`, `main` and `setupTests` carry no role and no subject — the app's entry points. A bare name
is legal in one other place: inside a folder that already carries the context — `components/`,
`utils/`, `tests/` — or when it is the file named after its own folder. `no-misnamed-primary-file`
owns the spelling of that last one.

## Roles

`accessor`, `actions`, `auth`, `business`, `code`, `columns`, `config`, `constants`, `context`,
`controller`, `data`, `defaults`, `demos`, `errors`, `filters`, `generated`, `handlers`, `harness`,
`hooks`, `middleware`, `mocks`, `mockHandlers`, `model`, `options`, `permissions`, `provider`,
`reducer`, `queries`, `repository`, `router`, `routes`, `schema`, `seed`, `selectors`, `service`,
`spec`, `states`, `storage`, `styles`, `transformers`, `types`, `utils`.

The same list is `AllowedRoles`, and the same roles decide `role-export-name` and `role-comment`.
The patterns built from it are not data but code: `AllowedSuffixRegexps` is assembled in the rule
file, since a regular expression is derived from the list rather than declared beside it.

## Where it runs

`src` and `server`, `.ts`, `.tsx`, `.js` and `.jsx` — except `public/**` and `**/*.d.ts`.
