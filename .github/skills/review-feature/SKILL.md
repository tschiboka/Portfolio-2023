---
name: review-feature
access: read
description: 'Reviewing a whole feature. Scope, a per-file pass through review-file, and one aggregated result with cross-file findings.'
---

# /review-feature

## When to use

- A feature, folder, or chunk of related files needs reviewing.
- A ticket's checklist entry names a feature or subfeature, and the whole of it is next.

## Scope

Owns the result for a set of files and the relationships between them — duplication,
generalisation, and drift between siblings.

It does not own the standard (the skill for each file's type is), nor the per-file
result (`/review-file` returns it), nor the fixes (`/address`, `/implement`).

## Rules

- **Every in-scope file gets a `/review-file` result** before the feature is called
  reviewed. A file without a result is reported as unreviewed — never implied
  reviewed by omission.
- **One aggregated table, not one per file.** The `/review-file` results are the
  evidence; this skill produces the summary over them.
- **Cross-file findings are separate.** None of the five below belongs to any one
  file's result.
- **The cross-file list is five questions**, each naming the files it relates:
    - _Duplication_ — do two siblings hold the same block that wants one shared home?
    - _Generalisation_ — is the difference between them data rather than code?
    - _Drift_ — do they solve one problem two ways: naming, error handling, state shape?
    - _Contract_ — has a request/response pair two features share diverged?
    - _Promotion_ — has a domain type or helper reached its second consumer without
      moving to `common/types` or `common/utils`? A single file cannot see this.
- **Scope is confirmed, not assumed.** A boundary that is unclear, or that spans
  more than one folder, gets granular options before any file is opened.
- **Never invent a rule**, and state what could not be verified — as in
  `/review-file`.
- **The gate runs once, before the first file.** `npm run lint` over the feature
  is the registry's answer for every file in scope; a file it fails is reported as
  blocked and gets no per-file result until it passes. The gate's own list is
  never repeated in either table.

### The aggregated table

One row per in-scope file, summarising rather than repeating.

```text
| #   | File | Skill | Findings | Sufficient |
```

`Sufficient` answers `YES`, `NO` or `BLOCKED` — a blocked file has no findings of
its own until the gate passes.

Cross-file findings are a second table, since they belong to no single file:

```text
| #   | Finding | Files | Priority |
```

## Workflow

1. Establish the feature scope.
2. If more than one folder, or the boundary is unclear, offer granular scope
   options — such as reviewing each subfeature on its own.
3. Confirm the scope.
4. Determine the domains involved.
5. Identify every in-scope file.
6. Run the gate over that list, and mark every file it fails as blocked.
7. Run `/review-file` for each file the gate passes.
8. Track an explicit result per file. Nothing is reviewed without one.
9. Return one aggregated table, and report any file that was not reviewed.
10. Add the cross-file and feature-level findings as their own list.
11. Offer `/address` per finding, and `/document-done` once the feature is
    sufficient.
