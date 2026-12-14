# `role-file-pascal`

A role file's stem is PascalCase.

```text
Contact.schema.ts        ✓
contact.schema.ts        ✗
tableSort.utils.tsx      ✗
```

## The report

```text
A role file is named `<Stem>.<role>.<ext>` — the stem opens uppercase, as in `Contact.schema.ts`.
```

## Reading

Only a name shaped `<stem>.<role>.<ext>` is governed, so an entry point — `index.ts`, `main.ts` — is
left alone, and so is a name that states no role at all.

## Where it runs

`src`, `common` and `server`.
