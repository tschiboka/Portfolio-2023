---
name: api
access: write
stack: 'openapi, redocly, hey-api'
description: 'Writing the hand-written OpenAPI documents under `api/`. Layout, naming, responses, schemas, descriptions, and the lint and generation gate.'
---

# /api

## When to use

- Adding, changing or removing an endpoint's API definition.
- Adding or changing a shared schema — `ErrorResponse`, `PageMeta`.
- Wiring or reviewing anything under `api/`.

## Scope

Owns the hand-written OpenAPI documents under `api/` and the generated types they
produce. Does not own the route or its handler (`router`), where a feature's own types live
(`types`), or how the client calls an endpoint (`queries`).

## Rules

### Layout

- One entry point per API: `api/app/openapi.yaml` and `api/projects/openapi.yaml`, holding
  `openapi`, `info`, `servers`, `paths` and `components.securitySchemes`; `servers` stays relative
  (`/`) — the origin belongs to the app.
- Path items live in `api/<project>/paths/` mirroring the route's own nesting — each segment
  after the project prefix becomes a PascalCase folder, the last the file: `/api/breakdowns/backfill`
  is `paths/Breakdowns/Backfill.yaml`, `/api/user/{id}` is `paths/User/Id.yaml`, `/` is
  `paths/ServiceHealth.yaml`. One path per file, its full path as the `paths` key.
- Schemas live in `api/<project>/schemas/<Type>.yaml` — one schema per file, the file
  named exactly after its generated type, its root the schema itself; shared schemas live in
  `api/common/<Type>.yaml`.
- Path files reference schemas by relative path (`../schemas/SettingsResource.yaml`,
  `../../common/ErrorResponse.yaml`, one `../` deeper per folder); the entry point's `paths` joins
  each path item by `$ref` using a JSON pointer (`/` escaped as `~1`).
- No `components.schemas` registration in the entry point — a `$ref` alias there makes Hey API
  emit a duplicate-name suffix (`Name` = `Name2`); the schema file's name alone decides the type.
- A contract the documents cannot carry — a WebSocket protocol — is hand-written beside them,
  `<Project>.socket.ts`, exported from the project's `index.ts` with the generated types; it
  moves to a generated document when one exists for its format (AsyncAPI).

### Operations

- `operationId` is camelCase, verb first — `getWidget`, `postWidget`.
- `summary` on every operation; `tags` name the feature.
- Endpoint types use exactly these names, never a bare entity type or `Req`/`Res` shortening:
  `<Verb><Entity>Request` is the operation's request (`url`, `path?`, `query?`, `body`),
  `<Verb><Entity>Payload` is its `body` component (its own schema even when identical — the
  generator collapses a `$ref` alias),
  `<Entity>Resource` is every wire entity, and `<Verb><Entity>Response` is the success body.
  The request parts OpenAPI cannot name — `<Verb><Entity>Query`, `<Verb><Entity>Params` and
  `<Verb><Entity>Headers` — take their shape from the generated request and only its name from
  the domain's types file: `type GetWidgetQuery = Defined<GetWidgetRequest['query']>`; never
  restate its fields.
  Front-end-only shapes keep their own names (`FeatureFormData`).

### Responses

- Declare only the statuses the route can answer; an emitted status with no declared schema fails
  response validation outside production.
- Every failure is the shared `ErrorResponse`.
- The response schema is the exact wire shape; no invented envelope.
- A bearer-guarded route declares `security`.

### Schemas

- Key order in an object schema is `type`, `description`, `required`, `properties`.
- `required` lists every field always present; an optional field says what its absence means.
- Enums are their own schema files (`<Entity>Status.yaml`), listing every value the server can
  return; reuse one, never copy its values into another schema.

### Descriptions

- Write for the client: meaning, units and sign, absence against null and empty.
- Leave out implementation notes, view names and another system's validation.

### Version and gate

- `info.version` matches `package.json`; the version-bump hook rewrites both entry points and
  `check:api` fails on drift.
- Redocly lints the API documents (`lint:api`) from `redocly.yaml` at the root; `build:api`
  bundles each entry into `bundled.yaml` (ignored) and Hey API generates the types from
  the `openapi-ts.config.ts` beside it, the TypeScript plugin only, into `generated/`;
  `check:api` fails when the generated files are stale or the `paths` keys are not
  alphabetical.
- A route and its API definition change in the same commit.

## Workflow

1. Add the operation to its path file and its schemas to `schemas/`.
2. `$ref` the path item from the entry point's `paths`.
3. Run the gate — `lint:api`, `build:api`, `check:api`.
4. Hand the generated types to the owning skill — `router`, `queries` or `types`.

## File structure

```text
api/
├── app/
│   ├── openapi.yaml
│   ├── paths/
│   │   ├── Settings.yaml          ← /api/settings
│   │   └── User/
│   │       └── Login.yaml         ← /api/user/login
│   └── schemas/
│       └── <Type>.yaml
├── projects/
│   ├── openapi.yaml
│   ├── paths/
│   └── schemas/
└── common/
    ├── ErrorResponse.yaml
    └── PageMeta.yaml
```
