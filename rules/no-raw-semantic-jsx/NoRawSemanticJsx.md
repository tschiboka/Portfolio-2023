# `no-raw-semantic-jsx`

A semantic element is written through the component that already names it.

```tsx
// refused
<h2>Contact</h2>
<p>Settled in 2023.</p>

// accepted
<Heading level={2}>Contact</Heading>
<Paragraph>Settled in 2023.</Paragraph>
```

## Errors — one replacement

| Raw          | Written as      |
| ------------ | --------------- |
| `h1`–`h6`    | `Heading`       |
| `p`          | `Paragraph`     |
| `small`      | `Caption`       |
| `code`       | `CodeText`      |
| `blockquote` | `BlockQuote`    |
| `ul`, `ol`   | `List`          |
| `a`          | `Link`          |
| `table`      | `Table`         |
| `figure`     | `Figure`        |
| `dialog`     | `Dialog`        |
| `form`       | `Form`          |
| `label`      | `Form.Label`    |
| `input`      | `Form.Input`    |
| `textarea`   | `Form.TextArea` |
| `button`     | `Form.Button`   |
| `fieldset`   | `Form.Fieldset` |
| `header`     | `Header`        |
| `main`       | `Main`          |
| `aside`      | `Sidebar`       |
| `span`       | `Text`          |

## Warnings — the choice is the writer's

| Raw       | Written as                                                              |
| --------- | ----------------------------------------------------------------------- |
| `section` | `Section`, `Region` or `Card`                                           |
| `div`     | `Box`, `Stack`, `Inline`, `Grid`, `Split`, `Spacer`, `Region` or `Card` |

## The tables

Both tables are `NoRawSemanticJsxConstants`, one row per tag, each row the tag, its severity, the
components that replace it and the sentence a report carries. A row is written out rather than
built by a helper: the object is data, so every member stands alone and reads as its own rule.

## Where it runs

`src/**/*.tsx` and `src/**/*.jsx` — except `public/**`, `server/**` and
`src/projects/WordDuelArena/**`.
