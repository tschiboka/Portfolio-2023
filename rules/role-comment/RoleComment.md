# `role-comment`

A role file says what it is: one comment, of the kind the role expects and carrying the tags its
declarations demand, above the declaration that names it — or, where the role places its comments on
its members, above each declaration it holds. This rule holds that comment to the tables below.

## Where the comment sits

Directly above the declaration the role is named by — the same statement `role-file-flow` calls the
body. Nothing between them: a blank line detaches the comment from the declaration, and a detached
comment documents the file rather than the role.

## What is enforceable

Six things, and the rule reports no more than them:

| Check                           | Why it is the one that can be made                      |
| ------------------------------- | ------------------------------------------------------- |
| a comment **exists**            | presence is a fact about the source                     |
| it is the **right kind**        | `/** */` and `//` are distinguishable                   |
| it is **attached**              | a blank line between comment and declaration is visible |
| every comment **belongs**       | one outside a declaration is visible                    |
| its **tags** are present        | parameters, returns, generics and throws are in the AST |
| its tags are **the right ones** | the role decides the rest                               |

The wording is not checkable. The second column of the table below is guidance the report repeats,
not a test.

## The table

Every role, in alphabetical order: what its comment must say, whether it may be left out, which kind
it takes, where it sits, and the tags a `jsdoc` must carry.

| Role                      | The comment must say                         | Optional | Kind   | Placement | Tags                 |
| ------------------------- | -------------------------------------------- | -------- | ------ | --------- | -------------------- |
| `accessor`                | the element it reaches, and what it drives   | no       | simple | role      | —                    |
| `actions`                 | what the row actions do                      | yes      | simple | role      | —                    |
| `auth`                    | who it lets through                          | yes      | jsdoc  | role      | `@param`, `@returns` |
| `code`                    | the source strings it holds                  | yes      | simple | role      | —                    |
| `columns`                 | the columns it declares                      | yes      | simple | role      | —                    |
| `config`                  | what the config tunes                        | yes      | simple | members   | —                    |
| `constants`               | the group of values                          | yes      | jsdoc  | members   | `@param`, `@returns` |
| `context`                 | what the context carries, and its default    | no       | jsdoc  | role      | `@default`           |
| `controller`              | the boundary it coordinates                  | no       | simple | members   | —                    |
| `data`                    | the content it holds                         | yes      | simple | members   | —                    |
| `defaults`                | the starting values it sets                  | yes      | jsdoc  | role      | `@param`, `@returns` |
| `demos`                   | — one export per item                        | exempt   | none   | none      | —                    |
| `errors`                  | the failures it names                        | no       | jsdoc  | role      | `@param`, `@returns` |
| `filters`                 | the filters it offers                        | yes      | simple | role      | —                    |
| `generated`               | — the generator decides                      | exempt   | none   | none      | —                    |
| `handlers`                | the flow each handler orchestrates           | yes      | jsdoc  | role      | `@param`, `@returns` |
| `harness`                 | what it mounts, and the flows it offers      | no       | jsdoc  | members   | `@param`, `@returns` |
| `hooks`                   | what each hook wraps                         | no       | jsdoc  | members   | `@param`, `@returns` |
| `middleware`              | what it does to the request before the route | yes      | jsdoc  | role      | `@param`, `@returns` |
| `mockHandlers`            | the endpoints the handlers stand for         | yes      | jsdoc  | members   | `@param`, `@returns` |
| `mocks`                   | what the fixtures stand for                  | yes      | jsdoc  | members   | `@param`, `@returns` |
| `model`                   | the document shape, and its constraints      | yes      | jsdoc  | role      | `@param`, `@returns` |
| `options`                 | the choices it offers                        | yes      | simple | role      | —                    |
| `permissions`             | what a capability allows                     | yes      | jsdoc  | role      | `@param`, `@returns` |
| `primary` (`Feature.tsx`) | what the screen or component is for          | no       | jsdoc  | role      | `@param`, `@example` |
| `provider`                | what state it holds, and who reads it        | no       | jsdoc  | role      | `@param`, `@returns` |
| `queries`                 | what each hook fetches or mutates            | no       | jsdoc  | members   | `@param`, `@returns` |
| `reducer`                 | the transition it owns                       | no       | jsdoc  | role      | `@param`, `@returns` |
| `repository`              | the collection it reads and writes           | yes      | jsdoc  | role      | `@param`, `@returns` |
| `router`                  | the endpoints it mounts, and their guards    | yes      | jsdoc  | role      | `@param`, `@returns` |
| `routes`                  | the paths it holds                           | no       | jsdoc  | role      | `@param`, `@returns` |
| `schema`                  | what is validated, and why                   | yes      | jsdoc  | members   | `@param`, `@returns` |
| `seed`                    | what it seeds                                | yes      | jsdoc  | role      | `@param`, `@returns` |
| `selectors`               | what it derives for the render               | no       | jsdoc  | members   | `@param`, `@returns` |
| `service`                 | the behaviour it owns                        | yes      | jsdoc  | role      | `@param`, `@returns` |
| `spec`                    | — the test name is the documentation         | exempt   | none   | none      | —                    |
| `states`                  | the states and their transitions             | no       | jsdoc  | role      | `@param`, `@returns` |
| `storage`                 | the keys and shape it persists               | no       | jsdoc  | members   | `@param`, `@returns` |
| `styles`                  | the style set it defines                     | yes      | jsdoc  | role      | `@param`, `@returns` |
| `transformers`            | the shape it maps from, and to               | no       | jsdoc  | members   | `@param`, `@returns` |
| `types`                   | — each type documents itself                 | exempt   | none   | none      | —                    |
| `utils`                   | what each helper is for                      | no       | jsdoc  | members   | `@param`, `@returns` |

An optional role that carries no comment is silent. One that carries the wrong kind is still
reported, because the kind is part of the role's shape rather than the author's preference.

**Placement** — `role` means one comment, above the declaration that names the role. `members`
means one above each declaration the file holds, and **none** above the export that groups them: a
name keyed in an object is a reference to a declaration, never prose of its own, so
`usePost: useRecordVisit` is documented where `useRecordVisit` is declared and `Queries` itself
carries nothing. A `members` role that holds nothing but that export falls back to `role` — unless
the export binds an object literal and carries no comment itself, where its **keys** are the members
and each documents itself. `none` means the table leaves the file alone entirely.

**Tags** — a `jsdoc` whose declaration asks for them must carry them. A declaration asks by what it
is, not by what the author felt like writing:

| Tag                           | Required when                                           | Read from                            |
| ----------------------------- | ------------------------------------------------------- | ------------------------------------ |
| `@param name - what it is`    | the declaration takes parameters, one tag each in order | `params`                             |
| `@returns what it gives back` | a value comes back                                      | a `ReturnStatement` with an argument |
| `@example`                    | the role is a component — one line showing a use        | the role                             |
| `@template`                   | the function declares type parameters                   | `typeParameters`                     |
| `@throws`                     | the body throws                                         | a `ThrowStatement`                   |
| `@default`                    | the role is `context`, and the file states its default  | the role                             |

A destructured parameter is `@param props`, since the pattern binds no name of its own. A `simple`
role takes no tags, and a tag that is not required is never refused — the author may still write one.

The Tags column above settles what a role asks for; the declaration then decides which of those
apply. `@template` and `@throws` sit outside it: they are asked wherever the code shows a type
parameter or a `throw`, whatever the role.

```ts
/**
 * Builds the leaf of a dotted name.
 *
 * @param name - the dotted name.
 * @returns the last part.
 */
const buildLeaf = (name: string) => name.split('.').pop()
```

Every comment in a governed file must also **attach** to a declaration or an export: directly above
it, or trailing on the line it ends. A comment above the imports, floating between them, or left
after the last statement is reported — an import is a path, never a declaration, so it takes no
comment. Directive comments — `eslint-disable`, `@ts-`, `tslint`, `prettier` — are configuration
rather than documentation, and are exempt from placement.

## Reading which role a file is

The **last role segment** of the name decides, so a chained role needs no row of its own: `utils`
answers for `Blog.queries.utils.ts` and `Blog.utils.ts` alike. A file whose last segment is its own
stem is the primary role.

A chain carrying `spec` is exempt whatever it ends in — `Blog.queries.spec.utils.tsx` is a test's
helper, and the test names its own cases. That puts `queries.spec.utils` outside the rule entirely.

## The reports

Eleven, each naming the declaration and what its comment must carry:

| Report              | Reads                                                          |
| ------------------- | -------------------------------------------------------------- |
| missing             | the declaration carries nothing above it                       |
| wrong kind          | a `//` where a jsdoc belongs, or the reverse                   |
| detached            | a blank line sits between the comment and the declaration      |
| stray               | the comment attaches to no declaration, or sits inside none    |
| export              | the export a `members` role names carries a comment of its own |
| param               | a parameter the jsdoc does not name                            |
| returns             | a value comes back and no `@returns` is written                |
| example             | a component shows no `@example`                                |
| template            | a type parameter goes unnamed                                  |
| throws              | the body throws and the jsdoc is silent                        |
| default             | a context states no `@default`                                 |
| attaches to nothing | it floats between imports, or sits after the last statement    |

## The drift guard

The table is **data**, not prose, because a guard can only check what code can read. The spec
asserts four things:

- every role in `RoleExportTokenMap` has a row — a role added with no comment decision fails
- every row names a real role, or one of the files the map leaves out: `primary`, `types`, `data`,
  `demos`, `generated`
- no row appears twice
- every kind is one of the three, so a typo cannot quietly switch a check off

## What this rule does not own

| Concern                               | Rule that owns it   |
| ------------------------------------- | ------------------- |
| where a statement sits in the file    | `role-file-flow`    |
| how many local types a file carries   | `single-local-type` |
| the name the role's export must carry | `role-export-name`  |
| a todo's ticket reference             | `todo-ticket-ref`   |

## Satisfying a report

1. Read the role in the message and what its comment must say.
2. Write it directly above the declaration, in the kind the table names.
3. If the declaration already carries a comment of the wrong kind, convert it rather than adding a
   second one.
4. If the role is optional and the comment would only restate the name, leave it out.
