# `validation-message-source`

A validation message is built by `ValidationMessage`, never written out.

```ts
// refused
yup.string().required('This field is required')

// accepted
yup.string().required(ValidationMessage.required('name'))
```

## The report

```text
A validation message must be built by ValidationMessage, so one wording serves every field.
```

## Where a method carries its message

| Message in slot 0                                                                | Message in slot 1                                              |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `defined`, `email`, `integer`, `negative`, `positive`, `required`, `url`, `uuid` | `length`, `matches`, `max`, `min`, `notOneOf`, `oneOf`, `test` |

`.test({ name, message })` carries its message as a property. A method absent from the table names
none — `shape` takes fields and `oneOf` takes a list — so guessing a slot for it would report
correct code.

## Where it runs

`**/*.schema.ts` under `src`, `common` and `server`.
