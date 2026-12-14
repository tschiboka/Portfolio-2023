# 0013 - Matching specs across `server/`

## 1. Description

The `server/` pass of the rule that [0011](./0011-matching-spec-fe.md) builds. The open question
here is not coverage but which roles are testable at all: a repository needs a database, a
router delegates in one call, and a schema is worth a test only where it encodes a rule nobody
else states.

So this ticket starts by deciding the `YES` rows for the BE roles, then applies the rule to
them. A router that delegates is expected to be exempt; a service that assembles is not.

## 1.1 Info

| Status       | In progress |
| ------------ | ----------- |
| Last updated | 2026-12-06  |
| Created      | 2026-11-20  |
| Scope        | `server/`   |

## 2. Feature Dev Checklist

- [ ] The `YES` rows for BE roles, decided and recorded in `rules/matching-spec/MatchingSpec.constants.ts`
- [x] The rule run over `server/`, with every file it reports listed
- [x] A `server` Vitest project against `mongodb-memory-server`, with `ServerTest` holding the arrangement, the assertions and one-request HTTP
- [x] `Users.service.ts` - registration and its three refusals; `confirm` creating the user, the consumed token, the concurrent claim, the taken name, a tampered and an expired token
- [ ] `Users.service.ts` - `login`: an unknown email, a wrong password, and the token the success carries
- [ ] `Users.service.ts` - `session`: a vanished user's 404, and the user plus settings it answers
- [ ] `Settings.service.ts` - a spec at all: `get` unseeded, `create` answering 409 when one exists and 400 on an invalid body before that check
- [ ] `Settings.schema.ts` - `sessionHeartbeatInMs` either side of its band; the outside-band fixture does not cover the field yet, so the new bounds are unexercised
- [ ] `Auth.middleware.ts` - the `authorise` branch answering 403 for a signed-in non-admin, beside the four `authenticate` cases already written
- [ ] `Settings.router.ts` - `POST /api/settings` refused with no token and refused for a non-admin, accepted for one; the router proves the guard is mounted, the middleware spec cannot
- [x] `Users.schema.ts` - an unknown key, every field limit either side of its band, the email rule, the login and token validators
- [x] `Users.auth.ts` - the expiry floor, and the stamp it produces
- [x] `Users.model.ts` - defaults, and the email and names normalised on construction
- [x] `Settings.schema.ts` - both expiry bands, the feature-name length and its uniqueness
- [x] `Settings.model.ts` - a default for every path on an empty document
- [x] `App.middleware.ts` - an `ApiError`'s status and message, a plain error as 500, a rejecting log write, and a route that throws behind a router
- [x] `Activity.service.ts` - the merged feed and its order, the context counts, the type and path filters, the date range and its boundary, both sorts, the page slice and both clamps
- [x] `Activity.transformers.ts` - a row per collection, the message payload, the error and its stack, and an unnamed log
- [x] `Activity.router.ts` - no token, a non-admin, and an admin answered over HTTP
- [ ] Every other role file the rule names - a spec, or a `TODO: [0013]` carrying its reason
