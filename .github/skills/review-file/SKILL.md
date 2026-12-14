---
name: review-file
access: read
description: 'Reviewing one file against the skill that owns its type. Findings, and whether the file is sufficient.'
---

# /review-file

## When to use

- One file needs reviewing, or a suggested change to one file.
- The scope is a file, not a feature — a feature goes to `/review-feature`.

## Scope

Owns the result for a single file: what does not hold up, what could be shared, and
whether the file is sufficient.

It does not own the standard — the skill for the file's type is the standard, and
this skill loads it. Nor the mechanical standards: the registry decides those. It
does not fix anything: `/address` and `/implement` do, and this skill only offers
them.

## Rules

- **Determine the file type, find the skill that owns it, and load it.** The review
  is against that skill, and every finding cites the rule it breaks.
- **`AGENTS.md` covers what no skill does.** Its decidable rules are already the
  registry's — `no-raw-semantic-jsx` for common UI, `predicate-case` for
  predicates, `no-qualified-type` for how a type is referenced. What is left needs
  a reader: never write one-off generic code, never mutate an argument, and the
  folder boundary in §1.4.
- **The registry is not the reviewer's work.** `rules/` is the registry and
  `npm run lint` is its only authority — role suffix and role comment, export
  name, file flow, import and export order, barrels, deep imports, duplicate and
  unused imports, `interface`, raw styling values, loop statements, test naming,
  magic values. Read the tooling result; never restate it as a finding. A file
  that fails the gate is reported as **blocked**, not reviewed.
- **What is left is judgement** — the eight calls [`0009` §5.1](file:///c:/Users/tibia/Desktop/tschiboka/Dev/Portfolios/Portfolio_2023/docs/0009-linting-rules#L1241)
  keeps for a human, each argued through the owning skill rather than from memory:
    - `ui` — is everything below the feature root reaching state through the context?
    - `queries` — do one path's several operations share a subpath?
    - `types` — does a shared type already express this shape, and has a domain type
      reached its second consumer without moving to `common/types`?
    - `table` — is persistence opted out deliberately?
    - `auth` — does the guard sit closest to what it protects?
    - `AGENTS.md` — is this one-off generic code, and does anything mutate an
      argument or shared state?
- **Cohesion and placement are argued, not listed.** A file can pass every rule and
  still be the wrong file for the thing it holds; that is a `SHOULD`, and it cites
  the skill's file structure rather than a rule.
- **Run the extra-DRY pass.** Look for anything that could be reused, generalised,
  or moved to a shared home. No authoring skill asks this; it is why a review exists.
- **Never invent a rule.** A finding cites a requirement, a skill, `AGENTS.md`, or
  the file's own evident defect. Something that merely differs from your preference
  is not a finding.
- **State what could not be verified.** Absence of a co-located spec does not by
  itself mean a file is untested.
- **A file with no findings still gets a result.** Zero findings is a result.

### Priority

- `MUST` — blocks sufficiency. A requirement missed, an architecture failure, a defect.
- `SHOULD` — worth having before the file is called done.
- `COULD` — nice-to-have.

**The result**

```text
FILE: <path>
SKILL: <the skill this file was reviewed against>
FINDINGS: <MUST / SHOULD / COULD items, or NONE>
DRY: <what could be shared, generalised or moved, or NONE>
UNVERIFIED: <what could not be established, or NONE>
SUFFICIENT: <YES | NO>  <one line — what settles it>
```

`SUFFICIENT: NO` names the one thing that would make it yes. A blocked file has
no result beyond the gate's own output.

## Workflow

1. Determine the file's type.
2. Find the skill that owns that type and load it.
3. Read the gate's result for the file; where it fails, report **blocked** and stop.
4. Review the file against that skill, for the calls the registry cannot decide.
5. Check the `AGENTS.md` concerns no rule decides — one-off generic code, mutated arguments, the folder boundary.
6. Run the extra-DRY pass.
7. Return the result.
8. Offer `/address` per `MUST` or `SHOULD`, and `/document-done` once sufficient.
