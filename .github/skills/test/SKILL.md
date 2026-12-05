---
name: test
access: write
stack: 'vitest, testing-library, msw, mongodb-memory-server'
description: 'Authoring feature and unit specs, mock data, fixtures, MSW handlers, and TestScreen rendering.'
---

# /test

No code here. Every claim below points at an example file beside this one.

## When to use

- Writing or extending a spec, feature or unit tests.
- Creating, extending or migrating mock data.
- Deciding where a mock lives.
- Locking down business behaviour.

## Scope

Owns test implementation from mock construction through to assertion.

Covers:

- mock location and builders
- test fixtures and MSW handlers
- feature test setup
- accessors
- spec structure and assertions

Does not decide what a feature should do, and does not judge code quality — that is `review-file` and `review-feature`.

## Rules

- **A mock lives in one of two homes**: `common/mocks/` when shared, `Feature/tests/Feature.mocks.ts` when local. A feature never re-declares a common one.
- **Every mock is a builder constant.** No spread-overrides.
- **All props populated**, optional included.
- **No literal identity values** — `TestMocks` for primitives, `AppRoutes` for routes, the common util for derived values.
- **`HttpMethods` and `HttpStatus` are never strings or numbers.**
- **`response` takes the builder**, not `.build()`.
- **Accessors first.** A hand-rolled query against a component with a contract is a bug in the spec.
- **A spec drives its feature through its harness** — `AdminHarness.Render({ handlers })`, then `Admin.Get.backfill()`, `Admin.Do.click('backfillButton')`, `Admin.Expect.text.heading('Admin')`. Until a feature has one, `FeatureTestUtils.customRender`; [0011](../../../docs/0011-matching-spec-fe.md) Step 8 retires it.
- **`Do` is one gesture, `Flow` is the journey.** A sequence spanning several steps belongs in `Flow`.
- **`Render` comes first.** A harness throws on any call before it, and again once the document is cleared.
- **The harness owns the query and the assertion.** A `screen.getBy…` or `expect(element)…` in a spec is a gap in the harness.
- **`it('should <verb> …')`, inside a `describe`** named for the feature in PascalCase. Never `test(…)`.
- **Everything above `describe`** goes to `Feature.spec.utils.ts`, and only what the harness cannot know: a shared label, a handler set a case replaces.
- **A harness is tested like any other code** — one spec per channel in `common/ux/Test/Harness/tests/`.

## Workflow

### Where a mock lives

A common mock is the **base**, in `common/mocks/` behind `@common-mocks`. A feature derives its
variations in `Feature/tests/Feature.mocks.ts` and exports them.

Never spread-override a built object — `{ ...MockResource.build(), status: 'active' }` bypasses
typing and drops the builder. Go through `MockBuilder`.

### Building a mock

Every mock is a `MockBuilderType<T>` constant built with `MockBuilder`; its surface is
`MockBuilder.types.ts`, not this page. The derivation that has no alternative is `modify`, and a
feature that needs more than it should say why.

Reference: `TestMocks.ts` — the shared primitives and the builders over them.

### Primitives

Test-identity values — ids, names, emails, tokens, timestamps — come from `TestMocks`. Domain constants (`'active'`, `'archived'`) stay inline.

Search `TestMocks` before writing any literal and extend it before writing a second one. A genuinely new primitive belongs there, never as a feature-local `TEST_*` constant.

If a field needs a different type — a `Date` where `TestMocks` holds an ISO string — convert at the call site rather than adding a new value.

Never hand-roll a value a common util already produces. Durations come from the `DateTime` units, route strings from `Paths`.

### Handler groups

`Feature/tests/Feature.mocks.ts` exports a single umbrella constant, `FeatureMockHandlers`, grouped by subfeature then HTTP verb — never bare handler variables.

Subfeature key is PascalCase and optional — omit it for a flat feature. Verb key is the PascalCase of the method, with `Rejected` appended for the failure variant — `Post`, `PostRejected`, `PostRejectedNoMessage`, never `PostError`.

`Defaults` is the umbrella's own member: the handler set a spec registers wholesale. Hoist the shared builder to a local const so `Defaults` and the verb entry reference one definition.

Every handler is a local const, JSDoc'd with its method and outcome. A successful handler is not a function, since nothing about it varies. A failure variant takes no argument either; write a second const when a different failure needs exercising, as `PostRejectedNoMessage` does.

| Field      | Comes from                                            |
| ---------- | ----------------------------------------------------- |
| `method`   | `HttpMethods.POST` / `.GET` — from `@common-ux/Test`  |
| `status`   | `HttpStatus.BAD_REQUEST` — from `@common-utils`       |
| `response` | the `MockBuilder` constant itself, **not** `.build()` |

The path is the one literal — the API route the handler intercepts, written as `'/api/…'`. Do not reach for `Paths` or `apiRoutes`: those name client routes and server routes respectively, and neither resolves to the intercepted URL.

Reference: `Feature.mocks.ts` — the handler umbrella shape.

### Specs

Feature spec: `tests/Feature.spec.tsx` — renders through `Test.Screen.Do.render({ path: AppRoutes.Feature })`. Covers the main component, its `components/`, the wiring and the query hooks.

Role spec: `tests/Feature.<role>.spec.ts` — only where the role has pure, isolated behaviour.

No braces around a single-statement arrow body: `waitFor(() => expect(…))`, not `waitFor(() => { expect(…) })`.

Use table-driven `it.each` where behaviour is a matrix of the same shape. Cover every meaningful branch, edge case and value.

Reference: `Feature.spec.tsx` — the describe shape and assertion style.

### Use the harness first, then the accessors

A spec reaches its feature through `FeatureHarness.Render()` and never touches the document. Below it, `common/ux/Test/` holds one accessor per component: reach for it before any raw query — the accessor is the contract, a raw query only guesses at the DOM.

| Instead of                                | Use                                          |
| ----------------------------------------- | -------------------------------------------- |
| `getByRole('button', { name })` on a form | `Test.Form(label).Button(name)`              |
| `getByLabelText(...)` on an input         | `Test.Form(label).Input(name)`               |
| `getByRole('button', …)` on a `Section`   | `Test.Section(label).Do.toggle()`            |
| a loading-state `waitFor`                 | `Test.LoadingIndicator.Has.isLoading()`      |
| `getByRole('img', …)`                     | the owning component's accessor `Get.icon()` |

The accessor wraps the **element**; the `Accessor.user` singleton is the only sanctioned way to interact. If an accessor lacks a method, add the method to the accessor — not a workaround in the spec.

A missing method goes on the accessor, never in the spec. An attribute earns a `Get` reader (`autoComplete`, `type`); an interaction earns a `Do` action (`toggleReveal`) that resolves its own target by role and accessible name, never by selector or tag.

`screen.getByRole('heading')` for a plain heading is fine. The rule applies where the element is a component with a known contract.

### The harness

One per feature: `tests/Feature.harness.ts` exports `FeatureHarness` — the element map, the flows, and the `Render`. Reference: `Feature.harness.ts`.

Elements are declared by recipe; no query is written out:

| Recipe             | Resolves through       | When                                       |
| ------------------ | ---------------------- | ------------------------------------------ |
| `{ role, name? }`  | `getByRole`            | the default — a control, a heading, a cell |
| `{ label }`        | `getByLabelText`       | a form field with a label                  |
| `{ text }`         | `getByText`            | copy an article points at, not a control   |
| `{ placeholder }`  | `getByPlaceholderText` | only where no label exists                 |
| `{ altText }`      | `getByAltText`         | an image                                   |
| `{ title }`        | `getByTitle`           | where a title is the only text             |
| `{ displayValue }` | `getByDisplayValue`    | an input already holding a value           |
| `{ testId }`       | `getByTestId`          | last resort, never for structure           |
| `{ via: () => … }` | a component's accessor | wherever one exists — never a raw query    |

Every key yields `Get`, `GetAll`, `Query`, `QueryAll`, `Find`, `FindAll`, `Wait` and `Has`.

`Do` addresses them one gesture at a time: `click`, `dblClick`, `fill`, `pick`, `clear`, `check`,
`uncheck`, `paste`, `upload`, `hover`.

`Flow` takes no arguments — `Dictionary<() => Promise<void>>`. Compose with `this.Get.key()` and
`Accessor.user`; `this.Do.key()` does not compile there.

`Expect` asserts now, `WaitFor` the same check inside `waitFor`: `visible`, `absent`, `enabled`,
`disabled`, `checked`, `unchecked`, `text(value)`, `inputValue(value)`. Presence is `Wait.key()`.

A sub-feature spreads `super.Elements`, so its spec never repeats what sits above it.

### Kinds of spec

Three kinds, chosen by what is under test. A file holds one.

| Spec                     | Drives                    | Asserts                             |
| ------------------------ | ------------------------- | ----------------------------------- |
| `Feature.spec.tsx`       | the harness               | flows, `Expect`, `Wait`             |
| `Feature.<role>.spec.ts` | the role itself           | a value matrix over its own surface |
| `tests/<Unit>.spec.ts`   | a shared utility directly | every branch of that utility        |

A role spec calls the role and asserts accept or reject — a yup schema through `isValidSync`, one
boolean helper in `.spec.utils.ts`. No `try`/`catch`, no message scraping.

An infrastructure spec renders nothing and starts no server: a mock handler runs through its own
surface, `handler.run({ request, requestId })`.

### The mock server

`RequestBuilder` describes both directions of a call. Reference: `Feature.mocks.ts`.

| Prop       | Means                                                              |
| ---------- | ------------------------------------------------------------------ |
| `response` | what the fake endpoint answers                                     |
| `status`   | its status, 200 by default                                         |
| `request`  | the payload the caller must send; a different body is answered 400 |
| `error`    | fails the call at the transport                                    |
| `once`     | answers one call, then steps aside                                 |
| `hold`     | withholds the answer until `release()`                             |

`build()` returns the handler; the result also offers `updateResponse`, `release`, `callCount()`.

- **A declared `request` puts the payload under test** — a stray or missing field fails the suite.
- **`hold` reaches a loader's `true` half.** A suite that only waits for `false` proves nothing.
- **`callCount()` proves "once"** — a double mount or a retried click shows up as two.
- **A variant spreads the same options.** Hoist the definition; derive the held or rejected form.

### Fixtures and literal types

`TestMocks` is `as const`, so `MockBuilder({ … })` infers literals and `modify` refuses any other
value. Annotate the fixture with the domain type — `LoginFormData`, `RequestBuilderMock` — and the
literals widen once, at the source.

### Silencing output

Mute a deliberately provoked diagnostic **in that suite**: `vi.spyOn` in `beforeEach`,
`vi.restoreAllMocks()` in `afterEach`. `setupTests.ts` is for noise every suite makes.

### The renderer's limits

`Test.Screen.Do.render` mounts inside a `MemoryRouter` with a single `<Routes>` entry, so `useParams()` resolves against the path it was given. What it cannot do is re-address a mounted screen: `useNavigate` is mocked in `setupTests.ts`, and `<Link>` calls that same hook, so neither moves the location. A case that needs a second route value passes `children` — the screen plus a control that pushes through `useNavigationContext().navigator`. Record the gap, never guard over it.

## Server specs

The API is tested against a real MongoDB held in memory — uniqueness, atomic claims and
`findOneAndDelete` only behave as the services expect on a live one.

- **One project, declared once.** `vite.config.ts` holds a `server` project beside `unit`, `utils`
  and `dom`: `environment: 'node'`, `include: ['server/**/*.{test,spec}.ts']`, setup
  `./server/tests/setupTests.ts`. `npm test` runs it with everything else; `npm test -- --project server`
  runs only it. Never add a second Vitest config under `server/` — the root config already carries
  the `@common-*` aliases, and a config elsewhere resolves none of them.
- **The setup owns the database.** `setupTests.ts` starts one `MongoMemoryServer` per file, connects
  mongoose, sets `JWT_PRIVATE_KEY`, empties every collection between tests and stops the server
  afterwards. A spec never starts or stops one, and never seeds what a previous case left.
- **Arrange through `ServerTest.Set`** — `settings(patch)`, `user(patch)`, `emailAccepted()`. Each
  takes a patch over a shared fixture and builds it, so no spec restates a document.
- **Assert refusals through `ServerTest.Expect.refused(promise, status)`**, never
  `rejects.toMatchObject` written out: a service throws `ApiError`, and the status is the contract.
- **Assert validation through `ServerTest.Expect.valid` / `.invalid(result, field?)`** — a Joi
  result, with the blamed field named when one field is at fault.
- **HTTP is `ServerTest.Serve.request(app, path)`** — it listens on a free port, makes one request
  and closes again, so a spec never owns a server between cases. Use it for middleware, where the
  question is what Express answers.
- **Call the service directly for behaviour.** There is no MSW here and no `RequestBuilder`: both
  fake the browser's side of an HTTP call, and a service has no HTTP call to fake.
- **Database state is the arrangement.** A duplicate-name case seeds a user with
  `Set.user({ email: … })`; the registration under test supplies the rest.
- **Specs sit in `Feature/tests/`**, one per role with behaviour — `Users.service.spec.ts`,
  `Users.schema.spec.ts`, `Users.auth.spec.ts`, `Users.model.spec.ts`. A model spec covers defaults
  and normalisation, not collection behaviour.

Reference: `server/tests/ServerTest.ts`. Fixtures beside it in `server/tests/Server.mocks.ts`; a
feature's own in `server/App/<Feature>/tests/<Feature>.mocks.ts`.

## File structure

```text
Feature/
├── tests/
│   ├── Feature.spec.tsx
│   ├── Feature.mocks.ts
│   ├── Feature.mockHandlers.ts
│   ├── Feature.harness.ts        ← elements, flows and `Render`
│   ├── Feature.spec.utils.ts     ← only when a label or handler set is shared
│   └── Feature.<role>.spec.ts
common/mocks/
├── index.ts
├── TestMocks.ts
└── <Type>.mocks.ts
server/
├── tests/
│   ├── setupTests.ts             ← mongodb-memory-server, collection reset
│   ├── ServerTest.ts             ← Set, Expect, Serve
│   └── Server.mocks.ts
└── App/<Feature>/tests/
    ├── <Feature>.<role>.spec.ts
    └── <Feature>.mocks.ts
```

The render helper lives at `@shared-components/Screen/tests/Screen.spec.utils.tsx` and exports `ScreenTestUtils`. The `index.ts` beside it merges that harness with the common toolkit, so a spec imports `Test` from that barrel and reads one vocabulary throughout — `Test.Button`, `Test.Form`, `Test.Screen`. A feature's `Render` calls it; a spec does not.
