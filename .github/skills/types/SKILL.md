---
name: types
access: read
description: 'Defining and placing types. Where a type lives, how a wire or local type is shaped, and choosing between a generic and a specific one.'
---

# /types

## When to use

- Defining a request or response type.
- Deciding whether a type is generic, wire, or local.
- Deciding where a hand-written type lives when a second consumer needs it.

Any skill that defines a type uses this one — `queries`, `test`, `router`, `form`, `db`. Types are not defined ad hoc inside those skills.

## Scope

Defines and places types. Does not shape data for storage (`db`) or for transport
beyond the request/response definition (`router`).

## Rules

### Where types live

| Type                                                                              | Home                                                     | Import                     | Example                                    |
| --------------------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------- | ------------------------------------------ |
| **Generic** — language-level, no domain meaning (`Nil`, `Nullable`, `Dictionary`) | `common/utils/Generics/`                                 | `@common-utils`            | [`Generics.types.ts`](./Generics.types.ts) |
| **API wire** — anything a request or response carries                             | `api/<project>/` — written there, generated from it     | `@api/app`, `@api/projects` | [`Feature.types.ts`](./Feature.types.ts)   |
| **Feature-local** — used by one feature only                                      | `<Feature>.types.ts`                                     | local relative             | [`Feature.types.ts`](./Feature.types.ts)   |

There is no shared domain folder. A hand-written type that crosses a folder boundary lives
beside the module that owns the concept and leaves through that folder's barrel — the table
vocabulary in `common/utils/Table/Table.types.ts`, `CurrentUser` in
`common/utils/Server/Permissions/Permissions.types.ts`. `common` holds building blocks and
names no feature.

### Placement

- Generic, wire or local — by the table above. The test is who consumes it, not what it looks like.
- An `interface` is refused: a shape is a `type` alias, and only an ambient `declare`
  block may merge one.
- A nullable or optional union names its generic — `Nullable<T>`, `Optional<T>` —
  never written inline as `T | null` or `T | undefined`.
- A type moves to its owner's folder on its **second** consumer, never in anticipation of one. A type shared "just in case" is a type nobody owns.
- Never redeclare a shape a shared type already expresses.
- Export from the folder's `index.ts`.

### Naming

- API wire types follow the API's names, never a bare entity name and never `Req`/`Res`: `<Verb><Entity>Request`, `<Verb><Entity>Response`, `<Verb><Entity>Payload`, `<Entity>Resource`.
- A handler takes the generated pair directly — `TypedRequest<PostSettingsRequest>`, `TypedResponse<PostSettingsResponse>` — from `@common-utils/Server/Router`; no local alias is declared for it.
- A request part the document cannot name gets a one-line alias of the generated request: `type GetWidgetQuery = Defined<GetWidgetRequest['query']>`.
- A front-end-only shape keeps its own local name (`FeatureFormData`), and its transformer maps one onto the other.

### API

- The request and response shapes live in the API under `api/`, owned by `/api`; its generated types are the single source on both sides.
- Wire names are the API's — `<Verb><Entity>Request` / `<Verb><Entity>Response`, carrying `<Verb><Entity>Payload` and `<Entity>Resource`.
- Never restate a wire shape in a feature file once the API carries it.

### The feature file

- `<Feature>.types.ts` holds what this feature sends and receives. Wire types are imported from `@api/app` or `@api/projects`, never redeclared here.
- A form-only shape lives here beside the request type, and the transformer maps one onto the other.
- A request type is what the route accepts; a response type is what it answers with. Neither is the storage shape — that is `db`'s.

## Workflow

1. Generic, wire, or local?
2. If wire, it belongs in the API document — `/api` owns the name.
3. Local, the owning module, or `Generics` — by the table above.
4. Check no shared type already expresses the shape.
5. Add it and export it.
