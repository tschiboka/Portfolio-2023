# `role-file-flow`

A role file is read by its role, not by whatever drifted into it. This rule holds that shape.

## The flow

```text
imports          any number, comments between them allowed
<comments>       where they apply, including the JSDoc on the body
BlogProps        a component only
Blog / BlogUtils the declaration that names the role - exactly one
exports          only these may follow it
```

A component also carries its one `Props` type above the body; no other role does.
A file named after its folder is read as a component only where it _is_ one: it is a `.tsx`,
declares `<Stem>Props`, or renders JSX. A folder-named `.ts` module — `Arrays.ts`, `Predicate.ts` —
groups its helpers the way a role file does, so its helpers above the umbrella are its members, not
offenders.

Anything else — above **or** below the body — is reported. The JSDoc needs no check of its own:
it is a comment on the body, so it travels with it wherever the body sits.

The rule is closed at both ends on purpose. Forbidding only what sits _above_ the body leaves the
file open beneath it, which is the same cramming with the statements moved.

## Which roles it governs

The dividing line is whether the role's export **is** the declarations above it. Where the export
is an umbrella that reads the helpers above it, hoisting it would be a TDZ error, so those roles
are left alone.

Governing is the default: a role is checked unless the exemption table names it. That way a role
added to `RoleExportTokenMap` is governed from the moment it exists, rather than escaping quietly,
and the hints follow the same list — every role answers to its own name without a further edit.

Exemptions match **per segment**, so one `spec` row leaves `spec.utils` and `queries.spec.utils`
alone without naming each chain.

| Role                                                                                                                                                         | Governed | Why                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | --------------------------------------------------------------------------------------- |
| `Feature.tsx` (primary)                                                                                                                                      | yes      | the component is the file; one `Props` type above, nothing else                         |
| `provider.tsx`                                                                                                                                               | yes      | a component; state belongs to `context` or `constants`                                  |
| `context.ts`                                                                                                                                                 | yes      | one `CreateContext` call and no other statement                                         |
| `columns.tsx`, `actions.ts`, `filters.ts`                                                                                                                    | yes      | a value; `cell`/`variant` helpers are selectors                                         |
| `options.ts`, `constants.ts`, `defaults.ts`, `code.ts`, `styles.ts`                                                                                          | yes      | a value; a helper beside it is another constant                                         |
| `routes.tsx`, `states.ts`                                                                                                                                    | yes      | a map; helpers are utils                                                                |
| `service.ts`, `repository.ts`, `model.ts`, `router.ts`, `middleware.ts`, `auth.ts`, `permissions.ts`, `errors.ts`, `seed.ts`, `controller.ts`, `accessor.ts` | yes      | behaviour first, helpers imported from utils                                            |
| `config.ts`                                                                                                                                                  | no       | a config groups the values it names, the way utils does                                 |
| `utils.ts`, `selectors.ts`, `hooks.ts`, `transformers.ts`, `storage.ts`                                                                                      | no       | the file _is_ its helpers and the umbrella reads them, so hoisting would be a TDZ error |
| `schema.ts`                                                                                                                                                  | no       | `schema` and `resolver` are the members; `resolver-in-schema` owns it                   |
| `queries.ts`                                                                                                                                                 | no       | `queries-export-shape` owns the shape                                                   |
| `types.ts`, `data.ts`, `demos.tsx`, `generated.ts`, `business.md`                                                                                            | no       | no single export, so `getExpectationFor` answers `null`                                 |
| `tests/*` — `spec`, `mocks`, `harness`, `mockHandlers`, `spec.utils`                                                                                         | no       | each is a deliberate helper bag; a spec is a test contract with many exports            |

## How the home is chosen

Two questions, in this order. The first that answers wins.

### 1. What does the name say?

A name that ends with a role's word states its own home, and only that file is offered. Matching is
on the ending, lower-cased, so `defaults` and `buildDefaults` both answer `defaults`.

| Name ends with               | Home                        |
| ---------------------------- | --------------------------- |
| `defaults`                   | `<Feature>.defaults.ts`     |
| `options`                    | `<Feature>.options.ts`      |
| `config`                     | `<Feature>.config.ts`       |
| `constants`                  | `<Feature>.constants.ts`    |
| `data`                       | `<Feature>.data.ts`         |
| `selector`, `selectors`      | `<Feature>.selectors.ts`    |
| `style`, `styles`            | `<Feature>.styles.ts`       |
| `utils`                      | `<Feature>.utils.ts`        |
| `transformers`               | `<Feature>.transformers.ts` |
| `columns`                    | `<Feature>.columns.tsx`     |
| `actions`                    | `<Feature>.actions.ts`      |
| `accessor`                   | `<Feature>.accessor.ts`     |
| `filters`                    | `<Feature>.filters.ts`      |
| `handlers`                   | `<Feature>.handlers.ts`     |
| `hooks`                      | `<Feature>.hooks.ts`        |
| `states`                     | `<Feature>.states.ts`       |
| `storage`                    | `<Feature>.storage.ts`      |
| `schema`                     | `<Feature>.schema.ts`       |
| `queries`                    | `<Feature>.queries.ts`      |
| `context`                    | `<Feature>.context.ts`      |
| `provider`                   | `<Feature>.provider.tsx`    |
| `router`, `routers`          | `<Feature>.router.ts`       |
| `routes`                     | `<Feature>.routes.tsx`      |
| `service`, `services`        | `<Feature>.service.ts`      |
| `repository`, `repositories` | `<Feature>.repository.ts`   |
| `model`, `models`            | `<Feature>.model.ts`        |
| `middleware`                 | `<Feature>.middleware.ts`   |
| `auth`                       | `<Feature>.auth.ts`         |
| `permissions`                | `<Feature>.permissions.ts`  |
| `errors`                     | `<Feature>.errors.ts`       |
| `controller`                 | `<Feature>.controller.ts`   |
| `reducer`                    | `<Feature>.reducer.ts`      |
| `seed`, `seeds`              | `<Feature>.seed.ts`         |
| `harness`                    | `<Feature>.harness.ts`      |
| `mock`, `mocks`              | `<Feature>.mocks.ts`        |
| `mockhandlers`               | `<Feature>.mockHandlers.ts` |
| `code`                       | `<Feature>.code.ts`         |

### 2. What is the value?

A name that says nothing is offered every home its shape could take.

| The value                      | Homes offered                                        |
| ------------------------------ | ---------------------------------------------------- |
| a list, or a plain object      | `constants`, `data`, `options`, `config`, `defaults` |
| a function                     | `utils`, `selectors`, `transformers`                 |
| a function returning an object | `styles`, `selectors`                                |
| a function returning markup    | `components/`                                        |
| a call, `new`, or an `await`   | `utils`, `service`, `repository`                     |
| a type                         | `types`                                              |

## Worked examples

| Offender                          | Question answered                  | Report                                                                            |
| --------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------- |
| `getCellStyle` in `Layouts.tsx`   | the name ends `style`              | `Layouts.styles.ts`                                                               |
| `wrapItems` in `Layouts.tsx`      | a list, and the name is silent     | `Layouts.constants.ts`, `.data.ts`, `.options.ts`, `.config.ts` or `.defaults.ts` |
| `frameworkOptions` in `Forms.tsx` | the name ends `options`            | `Forms.options.ts`                                                                |
| `toPillColor` in `BlogCard.tsx`   | a function, and the name is silent | `BlogCard.utils.ts`, `.selectors.ts` or `.transformers.ts`                        |
| `activityRouter` in a component   | the name ends `router`             | `Activity.router.ts`                                                              |
| `usersRepository` in a component  | the name ends `repository`         | `Users.repository.ts`                                                             |

## The limit worth knowing

A call's target is invisible at this level: `prisma.user.find()` and `vi.fn()` are the same
`CallExpression`. That is why the name table is whole — the name is the only signal a call carries.

## What this rule does not own

| Concern                                          | Rule that owns it              |
| ------------------------------------------------ | ------------------------------ |
| a second local type, or a type in the wrong file | `single-local-type`            |
| the name the role's export must carry            | `role-export-name`             |
| how many exports a role file has                 | `exactly-one-export`           |
| the order of exports and imports                 | `export-order`, `import-order` |
| a role file with no spec beside it               | `matching-spec`                |
| the shape a `queries.ts` exports                 | `queries-export-shape`         |

## Satisfying a report

1. Read the reported name and the homes offered.
2. Move the declaration into the sibling the name states, or into one of the homes its shape
   offers — creating that file if the feature has none yet.
3. Import it back. A component imports its selector; a service imports its repository helper.
4. Leave the role file with imports, its `Props` type where it is a component, the role, and any
   exports.
