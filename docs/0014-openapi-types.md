# 0014 - API types from the OpenAPI document

## 1. Description

OpenAPI becomes the shared API definition between the frontend and the backend. It is written by
hand — document-first — and both sides consume TypeScript types generated from it, so no API
request or response shape is declared twice.

OpenAPI is the API definition, not a shared application model. Yup keeps validating forms, Joi keeps
validating on the server, and the database keeps its own models; the document says only what
travels between them. The server also validates against it at the edge, which is where the
duplication it replaces actually lives.

## 1.1 Info

| Status       | Complete   |
| ------------ | ---------- |
| Last updated | 2026-12-19 |
| Created      | 2026-12-14 |
| Scope        | `api/`, FE and `server/` |

## 2. Feature Dev Checklist

- [x] Scaffold `api/app` and `api/projects`, nested as `server/` is — one entry point each, feature schemas joined by `$ref`
- [x] Redocly lint and Hey API type generation, one entry per project, the TypeScript plugin only
- [x] Scripts `lint:api`, `build:api`, `check:api`, the check sitting in the commit gate beside `check:tokens`
- [x] `@api/*` alias in `tsconfig.json`, `server/tsconfig.json`, `vite.config.ts` and `rules/aliases.ts`
- [x] Pilot one feature — `Settings`, its two endpoints — end to end
    - [x] `GET /api/settings` and `POST /api/settings` in the API
    - [x] Server reads the generated request and response types; Joi untouched
    - [x] FE reads the generated types; `common/types/app.ts` drops its copy
    - [x] A test asserting a real response against the bundled schema — enforced by the validator in 5.5
    - [x] The server validates the request and the response from the API
- [x] Roll the pattern over the rest of `app` — the 22 endpoints in §2.1
- [x] Roll it over `projects` — the 27 endpoints in §2.1, Typist first
- [x] Record the rule in the `types`, `router` and `queries` skills

## 2.1. Endpoint inventory

The 49 endpoints the API has to describe, by mount. `req → res` are the types the handler
declares today; `—` marks a handler with no named pair, whose definition is read from its code.

### `api/app` — 22 endpoints in 12 routers

| Method   | URL                         | Types                                        |
| -------- | --------------------------- | -------------------------------------------- |
| `GET`    | `/`                         | — (ServiceHealth)                            |
| `POST`   | `/api/message`              | PostMessageReq → PostMessageRes              |
| `GET`    | `/api/visit`                | GetVisitReq → GetVisitRes                    |
| `POST`   | `/api/visit`                | PostVisitReq → PostVisitRes                  |
| `GET`    | `/api/like`                 | GetLikeReq → GetLikeRes                      |
| `POST`   | `/api/like`                 | PostLikeReq → PostLikeRes                    |
| `POST`   | `/api/schedule/daily-breakdown` | PostDailyBreakdownReq → PostDailyBreakdownRes |
| `POST`   | `/api/breakdowns/backfill`  | PostBackfillReq → PostBackfillRes            |
| `GET`    | `/api/activity/admin`       | GetActivityFeedReq → GetActivityFeedRes      |
| `GET`    | `/api/settings`             | GetSettingsReq → GetSettingsRes              |
| `POST`   | `/api/settings`             | PostSettingsReq → PostSettingsRes            |
| `GET`    | `/api/user`                 | GetUsersReq → GetUsersRes                    |
| `GET`    | `/api/user/session`         | SessionReq → SessionRes                      |
| `GET`    | `/api/user/:id`             | GetUserReq → GetUserRes                      |
| `POST`   | `/api/user/register`        | PostUserReq → PostUserRes                    |
| `POST`   | `/api/user/login`           | PostLoginReq → PostLoginRes                  |
| `POST`   | `/api/user/confirm`         | PostConfirmReq → PostConfirmRes              |
| `GET`    | `/api/log`                  | GetLogReq → GetLogRes                        |
| `DELETE` | `/api/log/:ids`             | DeleteLogReq → DeleteLogRes                  |
| `GET`    | `/api/categories`           | GetCategoriesReq → GetCategoriesRes          |
| `POST`   | `/api/categories`           | PostCategoryReq → PostCategoryRes            |
| `GET`    | `/api/sandbox/:case`        | GetSandboxReq → GetSandboxRes                |

### `api/projects` — 27 endpoints in 10 routers

| Method   | URL                                       | Types                                       |
| -------- | ----------------------------------------- | ------------------------------------------- |
| `GET`    | `/projects/gym/routines`                  | GetRoutineReq → GetRoutinesRes              |
| `POST`   | `/projects/gym/routines`                  | PostRoutineReq → PostRoutineRes             |
| `PATCH`  | `/projects/gym/routines/:id`              | PatchRoutineReq → PatchRoutineRes           |
| `DELETE` | `/projects/gym/routines/:id`              | DeleteRoutineReq → DeleteRoutineRes         |
| `GET`    | `/projects/gym/exercises`                 | GetExerciseReq → GetExercisesRes            |
| `POST`   | `/projects/gym/exercises`                 | PostExerciseReq → PostExerciseRes           |
| `PATCH`  | `/projects/gym/exercises/:id`             | PatchExerciseReq → PatchExerciseRes         |
| `DELETE` | `/projects/gym/exercises/:id`             | DeleteExerciseReq → DeleteExerciseRes       |
| `GET`    | `/projects/gym/difficulty`                | —                                           |
| `GET`    | `/projects/gym/equipment`                 | —                                           |
| `GET`    | `/projects/gym/muscle-group`              | —                                           |
| `POST`   | `/projects/typist/round`                  | PostRoundReq → PostRoundRes                 |
| `GET`    | `/projects/word_duel_arena/level/name`    | —                                           |
| `GET`    | `/projects/word_duel_arena/level/name/:name` | —                                        |
| `POST`   | `/projects/word_duel_arena/level`         | —                                           |
| `GET`    | `/projects/word_duel_arena/word/list`     | —                                           |
| `GET`    | `/projects/word_duel_arena/word/anagrams` | —                                           |
| `GET`    | `/projects/word_duel_arena/word/frequencies` | —                                        |
| `GET`    | `/projects/xmas_2025`                     | TypedRequest → GetPingRes                   |
| `GET`    | `/projects/xmas_2025/device`              | —                                           |
| `POST`   | `/projects/xmas_2025/message`             | PostMessageReq → PostMessageRes             |
| `GET`    | `/projects/xmas_2025/message`             | GetMessagesReq → GetMessagesRes             |
| `GET`    | `/projects/xmas_2025/message/device`      | —                                           |
| `PUT`    | `/projects/xmas_2025/message/device/markread` | —                                       |
| `GET`    | `/projects/xmas_2025/candles`             | TypedRequest → GetCandlesRes                |
| `PUT`    | `/projects/xmas_2025/candles`             | PutCandlesReq → PutCandlesRes               |
| `GET`    | `/projects/xmas_2025/candles/device`      | —                                           |

The WordDuelArena WebSocket routes (`initWebSocket`) are not HTTP and stay outside the API.

## 3. Decisions & Rationale

- The API documents are written by hand, one per project (`app`, `projects`), nested as `server/`
  is — not generated from routers, Joi or mongoose, so neither side owns the other's model.
- Types only: `RequestBuilder`, `FeatureQuery` and the interceptor stay. A generated SDK would
  replace a networking architecture that already works.
- Names follow the `/types` convention — `GetSettingsResponse`, `PostSettingsRequest` — so swapping
  a handwritten type for a generated one renames no call site.
- Generated files are committed and a check fails when they are stale, the way `tokens.generated`
  already works.
- Redocly lints the API documents; Hey API (`@hey-api/openapi-ts`, TypeScript plugin) generates.
- Yup, Joi and mongoose each stay as they are. No Zod: it only pays in a code-first pipeline, which
  document-first rules out.
- The server validates both directions from the API (`express-openapi-validator`, Ajv
  underneath). Its errors map into the existing `{ message, title, detail, data }` envelope, or the
  client interceptor loses the wording it reads.
- Requests are validated everywhere; responses only where `NODE_ENV !== 'production'`. Response
  validation is the costly half and the one that catches drift — and drift is caught in tests, not
  in front of a visitor.
- `PaginatedResponse<T>` goes: it has one consumer, `GetActivityFeedResponse`, and each paginated
  endpoint gets its own concrete generated response. `PageMeta` is not a generic but a shared
  schema the wire carries — it moves into the API, and the table, the paging helper and the
  response types all read the generated one instead of declaring it.
- `ErrorResponse` (`message`, `title`, `detail`, `data`) becomes a `components.schemas` entry in
  both API documents, read by the server's responder and the client's interceptor alike. Failures stay
  as rich as they are; nothing about them is narrowed to a bare message.
