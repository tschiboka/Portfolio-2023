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
- **`AGENTS.md` covers what no skill does** — common UI components, predicates,
  generics, and the general project conventions. Check it after the skill does.
- **The registry is not the reviewer's work.** Role suffix, export name, import
  order, magic values, test naming, barrels and deep imports are `npm run lint`'s.
  Read the tooling result; never restate it as a finding.
- **What remains is judgement**: cohesion, placement, intent, the return shape a
  reader is meant to hold, and whether the file does what its feature requires.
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

`SUFFICIENT: NO` names the one thing that would make it yes.

## Workflow

1. Determine the file's type.
2. Find the skill that owns that type and load it.
3. Review the file against that skill.
4. Check the `AGENTS.md` concerns — common UI, predicates, generics.
5. Run the extra-DRY pass.
6. Return the result.
7. Offer `/address` per `MUST` or `SHOULD`, and `/document-done` once sufficient.
