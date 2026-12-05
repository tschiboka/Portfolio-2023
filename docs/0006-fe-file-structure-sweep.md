# 0006 — FE file structure sweep

> **Status:** In progress
> **Last updated:** 2026-12-05
> **Created:** 2026-08-29

---

## 1. Description

Every feature and subfeature in `src/` is reviewed against its requirements, one
entry at a time. Findings are addressed until the entry is sufficient, then its
line is ticked.

Standards are not a reviewer's job. Role suffix, export name, import order, magic
values, test naming, barrels and deep imports are the registry's — `npm run lint`
decides them, and a review that repeats them is noise.

The structural work this ticket started with is done: features sit under
`src/app/`, `src/portfolio/` and `src/projects/`, cross-cutting code under
`src/shared/`, and `common/ux/` no longer reaches into the app.

## 1.1 Info

| Status       | In progress |
| ------------ | ----------- |
| Last updated | 2026-12-05  |
| Created      | 2026-08-29  |
| Scope        | `src/`      |

## 2. Feature Dev Checklist

**Root files (`src/`)** — not feature lines: `globals.d.ts`, `index.ts`,
`main.styles.scss`, `main.tsx`, `routes.tsx`, `SetupTests.constants.ts`,
`setupTests.ts`, `vite-env.d.ts`

**APP — `src/app/`**

- [x]   1. App root files / barrels
    - [x]   1.1 Nested `Paths.Client` into `App` (32), `Portfolio` (20) and `Projects` (6) — 58 routes
    - [x]   1.2 Added `DeepValueOf` to `Generics`; `ClientRoute` re-derived from it
    - [x]   1.3 Rewrote the `Paths` spec to assert three areas and rooted leaves
    - [x]   1.4 Moved the three route configs off path literals
    - [x]   1.5 Renamed 18 `Paths.Client.*` call sites to `.App.*`
    - [x]   1.6 Deleted `globals.d.ts`
    - [x]   1.7 Deleted the unused `src/index.ts` barrel
    - [x]   1.8 Removed `AppRouteConfig.fallback` and its dead branch
    - [x]   1.9 Removed `AppRoute.name` from both types and 32 entries
    - [x]   1.10 Fixed five hardcoded `path="…"` props; `Xmas` corrected to `/projects/xmas2025`
    - [x]   1.11 Deleted the commented-out `*:focus` block
    - [x]   1.12 Deleted the dead `React Router Future Flag Warning` filter
    - [x]   1.13 Extracted the composition root to `src/app/App.tsx`; `main.tsx` mounts it
- [x]   2. Activities
- [x]   3. Admin
- [x]   4. Admin BreakdownPreview
- [x]   5. Categories
- [x]   6. EmailVerification
- [x]   7. Events
- [ ]   8. Home
    - [ ]   9. Home WebsiteStats
        - [ ]   10. WebsiteStats ActivityDetailsModal
        - [ ]   11. WebsiteStats ActivityTypePill
        - [ ]   12. WebsiteStats BreakdownTable
- [ ]   13. Login
- [ ]   14. Logout
- [ ]   15. Record
    - [ ]   16. Record AddRecords
- [ ]   17. Register
- [ ]   18. Remote
- [ ]   19. Stats
- [ ]   20. Tasks
- [ ]   21. User
- [ ]   22. UxStories
    - [ ]   23. UxStories components
        - [ ]   24. AccessGuards
        - [ ]   25. Buttons
        - [ ]   26. CodeBlocks
        - [ ]   27. Figures
        - [ ]   28. Forms
        - [ ]   29. Layouts
        - [ ]   30. Links
        - [ ]   31. LoadingIndicators
        - [ ]   32. Overlays
        - [ ]   33. Pills
        - [ ]   34. Regions
        - [ ]   35. StoryNav
        - [ ]   36. Tables
        - [ ]   37. TestAccessor
        - [ ]   38. Toggles
        - [ ]   39. Typography
- [ ]   40. App.routes

**PORTFOLIO — `src/portfolio/`**

- [ ]   41. Portfolio root files / barrels / routes
- [ ]   42. About
    - [ ]   43. About components
- [ ]   44. Article
    - [ ]   45. Article shell + registry
    - [ ]   46. Article content
        - [ ]   47. CyclicEmailScheduling
        - [ ]   48. DailyAnalyticsEmail
        - [ ]   49. GitCheatsheet
        - [ ]   50. GreenRooftop
        - [ ]   51. HookPattern
        - [ ]   52. JsDateValidation
        - [ ]   53. JsSorting
        - [ ]   54. Maybe
        - [ ]   55. ReactAnatomy
        - [ ]   56. RiffMaster
        - [ ]   57. SoundsWithHowler
        - [ ]   58. StoppingTestEntropy
        - [ ]   59. `__ArticleTemplate__`
        - [ ]   60. ZIndexLayers
    - [ ]   61. Article components
- [ ]   62. Blog
    - [ ]   63. Blog components
- [ ]   64. Clock
- [ ]   65. Contact
    - [ ]   66. Contact MessageAcknowledgement
- [ ]   67. Home
- [ ]   68. PrivacyPolicy
- [ ]   69. Projects
    - [ ]   70. Projects ProjectCard
    - [ ]   71. Projects ProjectFilter
- [ ]   72. UnderConstruction
- [ ]   73. Portfolio assets
- [ ]   74. Portfolio.routes

**PROJECTS — `src/projects/`**

- [ ]   75. Projects root files / barrels / routes
- [ ]   76. Gym
    - [ ]   77. Gym components
- [ ]   78. Typist
    - [ ]   79. Typist Editor
    - [ ]   80. Typist HeadsUpDisplay
- [ ]   81. WordDuelArena
    - [ ]   82. WordDuelArena common
        - [ ]   83. common components
        - [ ]   84. common utils
    - [ ]   85. WordDuelArena Home
        - [ ]   86. Home InvitationModal
    - [ ]   87. WordDuelArena LevelCreator
        - [ ]   88. LevelCreator LevelPreview
        - [ ]   89. LevelCreator WordOptionList
    - [ ]   90. WordDuelArena Session
        - [ ]   91. Session SessionGame
            - [ ]   92. SessionGame ExtraWords
            - [ ]   93. SessionGame GameControls
            - [ ]   94. SessionGame LetterWheel
            - [ ]   95. SessionGame SolutionBoard
        - [ ]   96. Session SessionHeader
        - [ ]   97. Session SessionOverlay
        - [ ]   98. WordDuelArena SessionWebSocket
- [ ]   99. Xmas
- [ ]   100. Projects assets
- [ ]   101. Projects.routes

**SHARED — `src/shared/`** (reviewed as folders and subfolders)

- [ ]   102. shared assets
- [ ]   103. shared components
    - [ ]   104. AccessGuard
    - [ ]   105. Figure
    - [ ]   106. Footer
    - [ ]   107. Nav
        - [ ]   108. Nav Components
        - [ ]   109. Nav MobileMenu
        - [ ]   110. Nav Submenu
        - [ ]   111. Nav SubNav
    - [ ]   112. Overlay
    - [ ]   113. PageSideMenu
    - [ ]   114. RouteError
    - [ ]   115. Screen
    - [ ]   116. ShareMenu
    - [ ]   117. StatusIcon
    - [ ]   118. ZoomedImage
- [ ]   119. shared context
    - [ ]   120. AppContext
    - [ ]   121. SessionContext
    - [ ]   122. VersionContext
- [ ]   123. shared queries
- [ ]   124. shared styles

**Renamed to disk** — `Xmas2025` is `Xmas`; `router.tsx` is `routes.tsx`;
`VersionChecker` is now `VersionContext` plus a `Footer/components` `VersionBadge`;
`TemplateArticle` is `__ArticleTemplate__`; `SessionWebSocket` is role files inside
`Session/`; `common utils` no longer holds a `Queries` folder.

**On disk, unlisted** — `portfolio/Home/{GetToKnowMe, HireIntro, Intro,
ProgrammingBuddy, Welcome}`, `Typist/Editor/Character`,
`Typist/HeadsUpDisplay/{HeadsUpMetrics, LetterBox}`, `Xmas/components`,
`shared/assets/fonts`.

**Outstanding, not a feature line**

- [x] FE `App.tsx` composition root; `main.tsx` becomes a mount call
- [ ] WordDuelArena letter wheel — no mouse or pointer events
- [ ] WordDuelArena Extra Words popup — see-through background

## 2.1 Temporary — 8. Home

- [ ]   8.1 Delete the `Padding-Test` block from `GuestHome` — a debug div with a padded child
- [ ]   8.2 Quote the paths in `Home/components/index.ts` singly, as the rest of the tree does
- [ ]   8.3 Recompose `GuestHome` on `Stack` and `Inline` instead of four raw `div`s
- [ ]   8.4 Render the tree through `Figure size="full"`, dropping the inline `width`
- [ ]   8.5 Delete the `Xmas edition - 2025` footer note from `Home.tsx`
- [ ]   8.6 Extend `Home.harness.ts` — the guest heading, the `Xmas Corner` button, the admin region
- [ ]   8.7 Write `Home.spec.tsx`: an admin sees the stats and a non-admin does not; the flag on shows the guest half and off does not; the button navigates to the Xmas project
- [ ]   8.8 Drop the `matching-spec` disable from `Home.tsx` now that a spec exists
- [ ]   8.9 Rename the `Xmass-welcome*` classes onto the feature's prefix

Deferred, and not a box: `Home.styles.scss` migrating to `Home.styles.ts`, which is where the
spacing literals could become `Const` values.

## 3. Decisions & Rationale

- Feature code is grouped by area — `src/app/`, `src/portfolio/`, `src/projects/` —
  with cross-cutting code in `src/shared/`.
- A role file exports `Feature<Role>`, mirroring the server's `FeatureSchema`.
- A new role is documented in `ARCHITECTURE.md` before it is used.
- Server specs run under the root Vitest project `server`, against
  `mongodb-memory-server`; the root config already carries the aliases, so no
  second config exists under `server/`.
- `MockBuilder` lives in `common/mocks/MockBuilder`, framework-free, so API specs
  use it without dragging MSW or React into a Node test.
- A registration token carries `expires` in epoch seconds, and `confirm` refuses
  one already past — the claim still burns it, keeping the single-use guarantee.
- Mail identity is two values: sender and owner mailbox, as `RESEND_FROM` and
  `OWNER_EMAIL` falling back to `server/App/Mail`. A feature owns only its subject.
- A feature flag is read from a list with `isArray`, never assumed: a string in
  that place would substring-match and grant access.

## 4. Open Questions

- Style-file extension — keep plain `.scss`, or standardise on `.styles.scss`?
- Are `.utils` and `.context` sanctioned roles, or does their content fold into an
  existing role?
- `.types` — bare named domain types, or a `FeatureTypes` namespace?
- Does the FE get an `App.tsx` composition root, or does `main.tsx` keep the
  provider stack?
