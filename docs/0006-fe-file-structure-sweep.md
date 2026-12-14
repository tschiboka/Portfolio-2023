# 0006 - FE file structure sweep

> **Status:** In progress
> **Last updated:** 2026-12-13
> **Created:** 2026-08-29

---

## 1. Description

Every feature and subfeature in `src/` is reviewed against its requirements, one
entry at a time. Findings are addressed until the entry is sufficient, then its
line is ticked.

Standards are not a reviewer's job. Role suffix, export name, import order, magic
values, test naming, barrels and deep imports are the registry's - `npm run lint`
decides them, and a review that repeats them is noise.

The structural work this ticket started with is done: features sit under
`src/app/`, `src/portfolio/` and `src/projects/`, cross-cutting code under
`src/shared/`, and `common/ux/` no longer reaches into the app.

Review restarted 2026-12-13. `review-file` and `review-feature` now load the skill
for each file's type and leave every decidable standard to `npm run lint`, so all
124 entries are open. The sub-items under 1–12 record work that was done and stay
ticked; what was reopened is their review verdict.

## 1.1 Info

| Status       | In progress |
| ------------ | ----------- |
| Last updated | 2026-12-13  |
| Created      | 2026-08-29  |
| Scope        | `src/`      |

## 2. Feature Dev Checklist

**Root files (`src/`)** - not feature lines: `globals.d.ts`, `index.ts`,
`main.styles.scss`, `main.tsx`, `routes.tsx`, `SetupTests.constants.ts`,
`setupTests.ts`, `vite-env.d.ts`

**APP - `src/app/`**

- [ ] 1. App root files / barrels
    - [x] 1.1 Nested `Paths.Client` into `App` (32), `Portfolio` (20) and `Projects` (6) - 58 routes
    - [x] 1.2 Added `DeepValueOf` to `Generics`; `ClientRoute` re-derived from it
    - [x] 1.3 Rewrote the `Paths` spec to assert three areas and rooted leaves
    - [x] 1.4 Moved the three route configs off path literals
    - [x] 1.5 Renamed 18 `Paths.Client.*` call sites to `.App.*`
    - [x] 1.6 Deleted `globals.d.ts`
    - [x] 1.7 Deleted the unused `src/index.ts` barrel
    - [x] 1.8 Removed `AppRouteConfig.fallback` and its dead branch
    - [x] 1.9 Removed `AppRoute.name` from both types and 32 entries
    - [x] 1.10 Fixed five hardcoded `path="..."` props; `Xmas` corrected to `/projects/xmas2025`
    - [x] 1.11 Deleted the commented-out `*:focus` block
    - [x] 1.12 Deleted the dead `React Router Future Flag Warning` filter
    - [x] 1.13 Extracted the composition root to `src/app/App.tsx`; `main.tsx` mounts it
- [ ] 2. Activities
- [ ] 3. Admin
- [ ] 4. Admin BreakdownPreview
- [ ] 5. Categories
- [ ] 6. EmailVerification
- [ ] 7. Events
- [ ] 8. Home
    - Deferred: `Home.styles.scss` to `Home.styles.ts`, where its spacing literals become `Const`
- [ ] 9. Home WebsiteStats
- [ ] 10. WebsiteStats ActivityDetailsModal
    - [x] 10.1 Named the third branch `Event Details`, through a selector rather than a ternary
    - [x] 10.2 Moved the `details` parse into a utils file, so unreadable JSON reads as absent
    - [x] 10.3 Split `Field`, `MessageContent` and `ErrorContent` into `components/`
- [ ] 11. WebsiteStats ActivityTypePill
    - [x] 11.1 Folded `TYPE_COLORS` and `SUMMARY_KEY` into one map over the type
    - [x] 11.2 Split out - `ActivityTypeLegend` sits in `components/`, and the map both read moved with it to constants
    - [x] 11.3 Dropped the `Object.entries` cast, which the typed map no longer needs
- [ ] 12. WebsiteStats BreakdownTable
    - [x] 12.1 Dismissed - the registry's `role-export-name` requires `BreakdownTableColumns`; the table skill's domain naming cannot apply to a role file
    - [x] 12.2 Accepted - a hidden column stays reachable in the expanded row, so one click is enough on a phone
    - [x] 12.3 One predicate decides which types carry details, and the action filter asks it
    - [x] 12.4 `sortBy` is derived from an exhaustive key map, so an unknown column sends nothing
    - [x] 12.5 Dropped the re-export of two `@common-types` types, which every consumer imports directly
- [x] 13. Login
    - [x] 13.1 Notifications and the interceptor
        - [x] 13.1.1 One axios instance - [RequestBuilder.ts](../common/utils/Query/RequestBuilder.ts#L200) sends all seven verbs through `ApiClient.instance`, so the interceptor sits on the client every caller already went through; the Query specs spy on the instance
        - [x] 13.1.2 Dismissed - the token is already attached per call by `FeatureQuery.token()` and `RequestBuilder.withAuthToken()`, so a request interceptor would duplicate the seam rather than replace it
        - [x] 13.1.3 Classify failures in a response interceptor - [ApiClient.ts](../common/utils/Query/ApiClient.ts#L10) answers one question for every failure - `unauthorized`, `forbidden`, `network`, `server` or `other` - and the interceptor asks it instead of testing a status itself. A screen reads `ApiClient.getFailureKind(error)` and never the number; the vocabulary is [ApiFailure](../common/utils/Query/ApiClient.types.ts#L2)
        - [x] 13.1.4 Answer a 401 in one place - [ApiClient.ts](../common/utils/Query/ApiClient.ts#L22) intercepts the 401 and calls the one handler the app registers, so no screen decides on its own and the refused token is dropped before it can be re-sent
        - [x] 13.1.5 Land an expired session on Login carrying the reason - the reason rides the history entry's `state`, not a query param, because a param loses the race against [Screen.tsx](../src/shared/components/Screen/Screen.tsx#L54)'s guard and would tell a stranger who opens a protected page in a private window that their session expired - [Session.hooks.ts](../src/shared/context/SessionContext/Session.hooks.ts#L22)
        - [x] 13.1.6 Read the reason on Login and say it - [Login.tsx](../src/app/Login/Login.tsx#L66) asks `SessionUtils.hasExpiredReason` of `location.state` and renders `Form.SubmitErrorMessage`; the state is `unknown`, so that guard is what makes the read safe
        - [x] 13.1.7 Discard a token the server has refused, instead of keeping it and re-sending it on every load - `endSession` in [Session.provider.tsx](../src/shared/context/SessionContext/Session.provider.tsx#L40) drops the stored token and raises `hasEnded`, which the guard reads at [Screen.tsx](../src/shared/components/Screen/Screen.tsx#L42); an API call, the poll and a reload all leave the same way
        - [x] 13.1.8 A notification surface a non-React interceptor can raise into - [Toast](../common/ux/Toast) draws one message and [NotificationContext](../src/shared/context/NotificationContext) keeps one toast per raise; [ApiClient](../common/utils/Query/ApiClient.ts#L46) hands every failure to it, a 401 included, and `skipToast()` keeps a request that words its own failure out. The story is [Toasts](../src/app/UxStories/components/Toasts/Toasts.tsx), driven by `/api/sandbox/:case`
        - [x] 13.1.9 Callers stop holding their own error state - [WebsiteStats](../src/app/Home/WebsiteStats/WebsiteStats.tsx) and [Admin](../src/app/Admin/Admin.tsx) drop theirs, because the queue now says it; the screens that word the failure themselves keep theirs and call `skipToast()` - Login, Register, Contact, Categories, EmailVerification and the level creator
    - [x] 13.2 Login's session behaviour
        - [x] 13.2.1 Sign the login token with the lifetime the settings hold - `generateToken` now requires a lifetime and signs with `expiresIn`, so every token carries an `exp`; `login` reads settings before signing and passes `sessionTokensExpireInMs`, and `register` passes the registration lifetime it already held - [Users.auth.ts](../server/App/Users/Users.auth.ts#L21), [Users.service.ts](../server/App/Users/Users.service.ts#L122)
        - [x] 13.2.2 Answer an expired token as expired - the catch asks `isInstanceOf(error, TokenExpiredError)` first and answers `ApiMessage.expired('token')`; the manual branch is gone. Covered over HTTP by no token, an unverifiable one, one signed a minute in the past, and one still valid - [Users.middleware.ts](../server/App/Users/Users.middleware.ts#L18), [Users.middleware.spec.ts](../server/App/Users/tests/Users.middleware.spec.ts#L1)
        - [x] 13.2.3 Twenty-four hour sessions by default - the defaults file takes the ceiling of the session band, so a fresh record is issued for 24 hours; a caller may still set another value inside the band at [Settings.constants.ts](../server/App/Settings/Settings.constants.ts#L12). A stored record keeps what it holds
        - [x] 13.2.4 A heartbeat the settings state - `sessionHeartbeatInMs` is bounded at an hour to a day in [Settings.constants.ts](../server/App/Settings/Settings.constants.ts#L16) and defaulted in [Settings.defaults.ts](../server/App/Settings/Settings.defaults.ts#L1); how often the client re-asks is a number the BE owns, delivered with the settings at login and rehydrate, so the client holds no constant of its own
        - [x] 13.2.5 Revalidate the session on that poll, so the BE alone decides - the rehydrate query re-asks every `sessionHeartbeatInMs`, taken from the settings the server last sent, so no timer and no constant exist on the client. The 401 the poll returns is answered by 13.1.4 - the token is dropped, Login is given the reason, and the queue raises the expired notice
        - [x] 13.2.6 Guard the route that writes the settings - `POST /api/settings` now carries `[authenticate, authorise]` while its `GET` stays public because Login reads it. The check moved out of Users into [Auth](../server/App/Auth/Auth.middleware.ts#L1), because Settings and Users would otherwise import each other - eleven importers repointed, the Users copy deleted. The guard's functions are `authenticate` and `authorise`, both verb-first, and its two types moved out of `Users/` so the folder imports nothing (`UserToken` to `common/types`, `AuthedRequest` to [Auth.types.ts](../server/App/Auth/Auth.types.ts#L1))
        - [x] 13.2.7 Dismissed - the nav's `/api/logout` is not a dead API link but the client route: `Paths.Client.App.Logout` is `/api/logout` at [Paths.ts L50](../common/utils/Paths/Paths.ts#L50), the router serves it through [App.config.ts](../src/app/App.config.ts#L112), and `Nav.defaults.tsx` names it correctly. The finding read a client path as a server one
        - [x] 13.2.8 Deleted `enableAutomaticLogoff` - logoff is not a switchable feature, and the flag was declared in nine places with no behaviour behind any of them. Expiry is unconditional now. A stored document keeps the key until it is next saved, which mongoose ignores meanwhile
    - [x] 13.3 Login's cleanup
        - [x] 13.3.1 Every rule reads `ValidationMessage` - [Login.schema.ts](../src/app/Login/Login.schema.ts#L13) names the field, the bound and the clause for all four rules
        - [x] 13.3.2 Pattern the email - `Regexp.Email` is read by [Login.schema.ts](../src/app/Login/Login.schema.ts#L16) and [Register.schema.ts](../src/app/Register/Register.schema.ts#L43), so a non-address fails before it is posted
        - [x] 13.3.3 Move `@keyframes rotation` beside the animation it drives - it is defined once, at [Form.styles.css](../common/ux/Form/Form.styles.css#L549), and both screens' copies are gone
        - [x] 13.3.4 Scope `.light form` to the screen - [Login.styles.scss](../src/app/Login/Login.styles.scss#L16) paints `.light .Login form` and [Register.scss](../src/app/Register/Register.scss#L25) its own
        - [x] 13.3.5 One style file - `Login.scss` is deleted and its rules live in [Login.styles.scss](../src/app/Login/Login.styles.scss#L1)
        - [x] 13.3.6 Drop the `100vw` header rule - it went with the file
        - [x] 13.3.7 Type the email field as `email` - [Login.tsx](../src/app/Login/Login.tsx#L89)
        - [x] 13.3.8 Drop `event?.preventDefault()` - `handleSubmit` already refuses the default
        - [x] 13.3.9 Pass the reveal prop as a bare boolean - the prop is a flag, so it is written as one
        - [x] 13.3.10 Hold the error as `Nullable<string>` rather than `''` - [Login.tsx](../src/app/Login/Login.tsx#L35), read through `isDefined`
        - [x] 13.3.11 Declare `LoginFormData` itself - [Login.types.ts](../src/app/Login/Login.types.ts#L1) is the form's own shape, not an alias of the request
        - [x] 13.3.12 Take the rejection text from `ApiMessage.invalidCredentials()` - [Login.mockHandlers.ts](../src/app/Login/tests/Login.mockHandlers.ts#L25) and the spec read one wording
        - [x] 13.3.13 Derive the rejection through `RequestBuilder.reject` - both rejected variants come off the one happy builder, [Login.mockHandlers.ts](../src/app/Login/tests/Login.mockHandlers.ts#L25)
        - [x] 13.3.14 Build `loginSuccess` with `MockBuilder` - [Login.mocks.ts](../src/app/Login/tests/Login.mocks.ts#L9); the handler registers the builder, not a wrapped object
        - [x] 13.3.15 Read `MockBuilder` from `@common-mocks` - [Login.mocks.ts](../src/app/Login/tests/Login.mocks.ts#L2), where the builders live
        - [x] 13.3.16 Name the submit error separately - [Login.harness.ts](../src/app/Login/tests/Login.harness.ts#L46) exposes `emailError` and `passwordError` scoped to their own fields, plus `submitError`
        - [x] 13.3.17 Drop `Flow.revealPassword` - `Do.click('passwordReveal')` is the one gesture
        - [x] 13.3.18 Assert validation through the harness - [Login.spec.tsx](../src/app/Login/tests/Login.spec.tsx#L72) waits on `emailError` and reads both fields' wording
        - [x] 13.3.19 Read the rejected message - [Login.spec.tsx](../src/app/Login/tests/Login.spec.tsx#L139) asserts the text, not only the presence
        - [x] 13.3.20 Cover the fallback message - a message-less rejection falls through to `ClientMessage.Failure.Login()` at [Login.spec.tsx](../src/app/Login/tests/Login.spec.tsx#L153)
        - [x] 13.3.21 Assert the bands' edges - exactly-min and exactly-max for both fields, email through `buildEmailOfLength`
        - [x] 13.3.22 `PostLoginResponse.settings` is one `Settings`, as every other carrier is - the array wrapped a singleton and forced a `[0]` at [Login.tsx](../src/app/Login/Login.tsx#L39)
    - [x] 13.4 Login's owed tests
        - [x] 13.4.1 BE - the heartbeat band is covered at each edge and one step either side at [Settings.mocks.ts](../server/App/Settings/tests/Settings.mocks.ts#L11) and [Settings.schema.spec.ts](../server/App/Settings/tests/Settings.schema.spec.ts#L11). A new [Settings.router.spec.ts](../server/App/Settings/tests/Settings.router.spec.ts#L20) proves `POST /api/settings` carries its guard while its `GET` stays public, and the `authorise` branch - 403 for a reader, 200 for an admin - sits at [Auth.middleware.spec.ts](../server/App/Auth/tests/Auth.middleware.spec.ts#L52). That spec also pinned the bare `{ message }` body the richer 401 had outgrown, so it now reads `data.reason` - [0013](0013-matching-spec-be.md)
        - [x] 13.4.2 FE - [Session.provider.spec.tsx](../src/shared/context/SessionContext/tests/Session.provider.spec.tsx#L15) covers the rehydrate call, the session it adopts, the loading state while it lands, the heartbeat the settings name, and both halves of the end-of-session contract. The redirect contract keeps its one spec, now in [tests/](../src/shared/context/SessionContext/tests/Session.utils.spec.ts#L1) instead of two places - [0011](0011-matching-spec-fe.md)
        - [x] 13.4.3 Common - `ApiClient`'s interceptor now raises one notice for a token the server keeps refusing and raises again once a call has succeeded, at [ApiClient.spec.ts](../common/utils/Query/tests/ApiClient.spec.ts#L160); `Params.withQuery` gained its three cases at [Params.spec.ts](../common/utils/Url/Params/tests/Params.spec.ts#L80). `Regexp.prefixWord` was already covered, so the finding had gone stale. [FeatureQuery.spec.ts](../common/utils/Query/tests/FeatureQuery.spec.ts#L21) spied the `axios` module while the builder posts through `ApiClient.instance` - every case made a real call until the spies moved to the instance - [0012](0012-matching-spec-common.md)
- [ ] 14. Logout
- [ ] 15. Record
- [ ] 16. Record AddRecords
- [ ] 17. Register
    - [ ] 17.1 Register hand-rolls its message blocks instead of `Form.SubmitErrorMessage` - [Register.tsx](../src/app/Register/Register.tsx#L126); moved here from 13.3.23
- [ ] 18. Remote
- [ ] 19. Stats
- [ ] 20. Tasks
- [ ] 21. User
- [ ] 22. UxStories
- [ ] 23. UxStories components
- [ ] 24. AccessGuards
- [ ] 25. Buttons
- [ ] 26. CodeBlocks
- [ ] 27. Figures
- [ ] 28. Forms
- [ ] 29. Layouts
- [ ] 30. Links
- [ ] 31. LoadingIndicators
- [ ] 32. Overlays
- [ ] 33. Pills
- [ ] 34. Regions
- [ ] 35. StoryNav
- [ ] 36. Tables
- [x] 37. TestAccessor
- [ ] 38. Toggles
- [ ] 39. Typography
- [ ] 40. App.routes

**PORTFOLIO - `src/portfolio/`**

- [ ] 41. Portfolio root files / barrels / routes
- [ ] 42. About
- [ ] 43. About components
- [ ] 44. Article
- [ ] 45. Article shell + registry
- [ ] 46. Article content
- [ ] 47. CyclicEmailScheduling
- [ ] 48. DailyAnalyticsEmail
- [ ] 49. GitCheatsheet
- [ ] 50. GreenRooftop
- [ ] 51. HookPattern
- [ ] 52. JsDateValidation
- [ ] 53. JsSorting
- [ ] 54. Maybe
- [ ] 55. ReactAnatomy
- [ ] 56. RiffMaster
- [ ] 57. SoundsWithHowler
- [ ] 58. StoppingTestEntropy
- [ ] 59. `__ArticleTemplate__`
- [ ] 60. ZIndexLayers
- [ ] 61. Article components
- [ ] 62. Blog
- [ ] 63. Blog components
- [ ] 64. Clock
- [ ] 65. Contact
- [ ] 66. Contact MessageAcknowledgement
- [ ] 67. Home
- [ ] 68. PrivacyPolicy
- [ ] 69. Projects
- [ ] 70. Projects ProjectCard
- [ ] 71. Projects ProjectFilter
- [ ] 72. UnderConstruction
- [ ] 73. Portfolio assets
- [ ] 74. Portfolio.routes

**PROJECTS - `src/projects/`**

- [ ] 75. Projects root files / barrels / routes
- [ ] 76. Gym
- [ ] 77. Gym components
- [ ] 78. Typist
- [ ] 79. Typist Editor
- [ ] 80. Typist HeadsUpDisplay
- [ ] 81. WordDuelArena
- [ ] 82. WordDuelArena common
- [ ] 83. common components
- [ ] 84. common utils
- [ ] 85. WordDuelArena Home
- [ ] 86. Home InvitationModal
- [ ] 87. WordDuelArena LevelCreator
- [ ] 88. LevelCreator LevelPreview
- [ ] 89. LevelCreator WordOptionList
- [ ] 90. WordDuelArena Session
- [ ] 91. Session SessionGame
- [ ] 92. SessionGame ExtraWords
- [ ] 93. SessionGame GameControls
- [ ] 94. SessionGame LetterWheel
- [ ] 95. SessionGame SolutionBoard
- [ ] 96. Session SessionHeader
- [ ] 97. Session SessionOverlay
- [ ] 98. WordDuelArena SessionWebSocket
- [ ] 99. Xmas
- [ ] 100. Projects assets
- [ ] 101. Projects.routes

**SHARED - `src/shared/`** (reviewed as folders and subfolders)

- [ ] 102. shared assets
- [ ] 103. shared components
- [ ] 104. AccessGuard
- [ ] 105. Figure
- [ ] 106. Footer
- [ ] 107. Nav
- [ ] 108. Nav Components
- [ ] 109. Nav MobileMenu
- [ ] 110. Nav Submenu
- [ ] 111. Nav SubNav
- [ ] 112. Overlay
- [ ] 113. PageSideMenu
- [ ] 114. RouteError
- [ ] 115. Screen
- [ ] 116. ShareMenu
- [ ] 117. StatusIcon
- [ ] 118. ZoomedImage
- [ ] 119. shared context
- [ ] 120. AppContext
- [ ] 121. SessionContext
- [ ] 122. VersionContext
- [ ] 123. shared queries
- [ ] 124. shared styles

**Renamed to disk** - `Xmas2025` is `Xmas`; `router.tsx` is `routes.tsx`;
`VersionChecker` is now `VersionContext` plus a `Footer/components` `VersionBadge`;
`TemplateArticle` is `__ArticleTemplate__`; `SessionWebSocket` is role files inside
`Session/`; `common utils` no longer holds a `Queries` folder.

**On disk, unlisted** - `portfolio/Home/{GetToKnowMe, HireIntro, Intro,
ProgrammingBuddy, Welcome}`, `Typist/Editor/Character`,
`Typist/HeadsUpDisplay/{HeadsUpMetrics, LetterBox}`, `Xmas/components`,
`shared/assets/fonts`.

**Outstanding, not a feature line**

- [x] FE `App.tsx` composition root; `main.tsx` becomes a mount call
- [ ] Admin and Login `mockHandlers` still declare rejection constants that `RequestBuilder.reject` now derives
- [ ] WordDuelArena letter wheel - no mouse or pointer events
- [ ] WordDuelArena Extra Words popup - see-through background

## 3. Decisions & Rationale

- Feature code is grouped by area - `src/app/`, `src/portfolio/`, `src/projects/` -
  with cross-cutting code in `src/shared/`.
- A role file exports `Feature<Role>`, mirroring the server's `FeatureSchema`.
- A new role is documented in `ARCHITECTURE.md` before it is used.
- Server specs run under the root Vitest project `server`, against
  `mongodb-memory-server`; the root config already carries the aliases, so no
  second config exists under `server/`.
- `MockBuilder` lives in `common/mocks/MockBuilder`, framework-free, so API specs
  use it without dragging MSW or React into a Node test.
- A registration token carries `expires` in epoch seconds, and `confirm` refuses
  one already past - the claim still burns it, keeping the single-use guarantee.
- Mail identity is two values: sender and owner mailbox, as `RESEND_FROM` and
  `OWNER_EMAIL` falling back to `server/App/Mail`. A feature owns only its subject.
- A feature flag is read from a list with `isArray`, never assumed: a string in
  that place would substring-match and grant access.
- A table's heading names it, and an explicit `ariaLabel` is the fallback for an
  untitled one. The component's own suite already asserted this, so a count in a
  visible title does reach the landmark's name; a harness that needs a stable
  name matches the title rather than overriding the component.
- A mock's failure is derived where it is used - `RequestBuilder.reject(status,
response)` - rather than declared as a second constant beside the success one.

## 4. Open Questions

- Style-file extension - keep plain `.scss`, or standardise on `.styles.scss`?
- Are `.utils` and `.context` sanctioned roles, or does their content fold into an
  existing role?
- `.types` - bare named domain types, or a `FeatureTypes` namespace?
- Does the FE get an `App.tsx` composition root, or does `main.tsx` keep the
  provider stack?
- Authorisation by capability - `authorise` reads `isAdmin` off the token today.
  A capability check needs `capabilities` carried in the token (a grant waits for
  the next login, up to the session lifetime) or read from the user on every
  request. Not decided, so the guard stays on `isAdmin`.
