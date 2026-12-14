# `no-empty-row-in-jsx`

A JSX element must not contain an empty row.

```tsx
// refused
<Stack>
    <Heading />

    <Paragraph />
</Stack>

// accepted
<Stack>
    <Heading />
    <Paragraph />
</Stack>
```

## The report

```text
A jsx element must not contain an empty row.
```

## Reading

The element's own text is split on line breaks and any row that is nothing but whitespace is
reported once, against the element. The layout is stated by the container's props — `gap`, `p` —
never by an empty row.

## Where it runs

`**/*.tsx` and `**/*.jsx`.
