# 0016 — Rename the repo to tschiboka-hub

## 1. Description

The repo is no longer a 2023 portfolio — it is the site and its projects. Rename everything from
`Portfolio-2023` / `portfolio-2023` to `tschiboka-hub`: the GitHub repo, the local folder, the
manifests, the docs and every in-tree reference, so the old name does not linger.

## 1.1 Info

| Status       | Planned    |
| ------------ | ---------- |
| Last updated | 2026-12-18 |
| Created      | 2026-12-18 |
| Scope        | repo, GitHub, Render |

## 2. Feature Dev Checklist

- [x] Rename the GitHub repo `tschiboka/Portfolio-2023` → `tschiboka/tschiboka-hub`
- [x] Rename the local folder `Dev/Portfolios/Portfolio_2023` → `tschiboka-hub`
- [x] Rename the local branch `main` → `master` (already done on GitHub) and point every remote at the new URL:
    - [x] `origin`
    - [x] `upstream`
    - [x] the stray remote named `Portfolio-2023`
- [x] Render: switch the service's deploy branch from `main` to `master`
- [x] `scripts/check-version-bump.js` — `origin/main:package.json` → `origin/master:package.json`
- [x] Rename the Render service and its `onrender.com` hostname; update the host wherever it is hard-coded:
    - [-] `common/utils/Paths/getURL.ts` and `common/utils/Paths/tests/Paths.spec.ts` — Render kept the hostname
    - [-] `src/projects/WordDuelArena/common/utils/ApiPaths/ApiPaths.ts` (`BE_HOST`) — Render kept the hostname
    - [-] `src/projects/Xmas/device/xmas_advent_device.ino` — Render kept the hostname
    - [-] if the hostname changes, update Cloudflare DNS records and any rule/cache naming the old host — hostname unchanged
- [x] Update the manifests:
    - [x] `package.json` — `name`, `description`, `repository.url`, `bugs.url`
    - [x] `package-lock.json` — root `name` and workspace entries
    - [x] `dark/package.json` — `repository.url`
    - [x] `dark/README.md` — raw image URLs
- [x] Update `README.md` title
- [x] Update the placeholder host in `.github/skills/router/getURL.ts`
- [x] Update the local-path link in `.github/skills/review-file/SKILL.md` (and any other `file://` links holding the old path)
- [ ] Update the OpenAPI `info.title`s (`api-contracts/*/openapi.yaml`, the contracts skill example) — lands with ticket 0014
- [x] Delete the stray `rules-tmp-lint.txt`
- [x] Rebuild or delete `dist/` and `server/dist/` — compiled output still carries the old host and name
- [x] Sweep the repo for `portfolio[-_ ]?2023` and confirm only the Render hostname (if not renamed) or intentional historical mentions remain
- [ ] Push and verify the deployed site still reaches the API

## 2.1. Task Details

References found by the sweep (excluding `node_modules`):

```text
.github/skills/review-file/SKILL.md
.github/skills/router/getURL.ts
common/utils/Paths/getURL.ts
common/utils/Paths/tests/Paths.spec.ts
dark/package.json
dark/README.md
dist/                           build output — regenerate
package-lock.json
package.json
README.md
rules-tmp-lint.txt
server/dist/                    build output — regenerate
src/projects/WordDuelArena/common/utils/ApiPaths/ApiPaths.ts
src/projects/Xmas/device/xmas_advent_device.ino
```

Not found anywhere: Cloudflare config, workflows, `public/` assets, `dark/*.vsix` binaries.

`docs/0014-openapi-types.md` and the contracts skill (in the stash) also carry `Portfolio 2023` in
the OpenAPI titles; they are updated through ticket 0014.

## 3. Decisions & Rationale

- Name: `tschiboka-hub` — short, fits a monorepo of the site, projects and experiments, and carries no
  year to age.
- Default branch is `master` (renamed on GitHub), hence the local branch, the remotes, Render and the
  bump script's `origin/master` follow it.
- GitHub redirects old URLs after a rename, so links in history and blog posts keep working.
- A Render service rename changes its `onrender.com` hostname, which breaks the device firmware and
  any external bookmark — hence the explicit follow-up list.

## 4. Open Questions

- The rename edits files ticket 0014 (stashed) also touches — do the rename after 0014 is committed,
  or before and reapply the stash?
