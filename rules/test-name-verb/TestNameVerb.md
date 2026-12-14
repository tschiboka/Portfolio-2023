# `test-name-verb`

A test name must open with `should `.

```ts
// refused
it('renders the blog', () => …)
test('should render the blog', () => …)

// accepted
it('should render the blog', () => …)
```

## The reports

| Written                  | Reads                                            |
| ------------------------ | ------------------------------------------------ |
| `it('renders the blog')` | A test name must open with "should ".            |
| `test('should render')`  | A test must be declared with `it`, never `test`. |

`it.each` and `describe.each` take their rows the same way, so a `%s` template still has to open
with `should `.

## Where it runs

`**/tests/**/*.spec.{ts,tsx}` and `**/*.spec.{ts,tsx}`.
