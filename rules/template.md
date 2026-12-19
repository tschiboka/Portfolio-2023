<!--
The standard rule document. One per rule, beside the rule's code:
  <rule-id>/<PascalCaseRuleId>.md
Copy the whole block below and fill it in top to bottom. Delete every comment and every
section that does not earn its place — the order below is the order readers expect.

Headings are sentence case and unnumbered. Prose is short declarative sentences, British
English. Code identifiers, paths and report text sit in backticks. Never restate a list
the code already owns — link the constants file instead, so the doc cannot drift.
-->

# `<rule-id>`

<!-- One sentence: what the rule refuses and what replaces it. No preamble. -->
<The rule in one sentence.>

<!-- Only where the boundary needs a word: where the single source lives, link it. -->

<Optional paragraph, at most two lines.>

<!-- Used by 36 of 39 docs. Omit only where prose states the shape completely. -->

```ts
// refused
<the shape the rule refuses>

// accepted
<the shape the rule wants>
```

## The report

<!-- Single message: copy it verbatim from the rule's constants. -->

```text
<the exact report message>
```

<!--
Reports instead of The report when the rule answers more than one way:
table, one row per report. Quote each message as the client reads it.
-->

| Written     | Reads                        |
| ----------- | ---------------------------- |
| `<trigger>` | `<message the report shows>` |

## Why

<!-- Only when the rule is not self-evident (7 of 39 docs have it). One paragraph. -->

## <The boundary sections the rule needs>

<!--
Pick from the headings the existing docs use; omit what does not apply and keep the
original names:
  What counts            — what the rule matches, defined precisely
  Exempt names           — names matched whole and never by prefix
  Left alone             — shapes that look matching but are deliberately not reported
  Legal shapes           — the closed set the rule accepts
  Worked example         — only for ordering or flow rules that are hard to hold in the head
  The tables             — where the rule's data lives, linking the constants file
  Reading                — how the rule reads the code (structural vs textual; edge behaviour)
  Autofix                — only when the rule fixes itself: what it does, when it declines (2 of 39)
-->

## Where it runs

<!-- Always last (35 of 39 docs). The globs, then the exceptions after the dash. -->

`<glob>` — except `<exception globs>`.
