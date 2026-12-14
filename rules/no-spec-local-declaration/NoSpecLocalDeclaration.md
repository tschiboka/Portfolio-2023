# `no-spec-local-declaration`

A spec declares nothing of its own: helpers and data live in role files.

## The reports

| Declared in the spec                | Reads                                                          |
| ----------------------------------- | -------------------------------------------------------------- |
| a function, or a const bound to one | A helper declared in a spec belongs in a `.spec.utils.ts` file |
| any other const, or a class         | Data declared in a spec belongs in a `.mocks.ts` file          |

## What stays in the spec

| Shape                                              | Why it stays                                         |
| -------------------------------------------------- | ---------------------------------------------------- |
| `const { getCodeBlock } = CodeTestUtils`           | a destructure binds no value of its own              |
| `const usePost = vi.mocked(Queries.usePost)`       | a handle resolves from the call above it             |
| `vi.mock('…')`                                     | a mocked module resolves from the file that mocks it |
| `beforeEach`, `afterEach`, `beforeAll`, `afterAll` | lifecycle, not a shared helper                       |
| a `type`                                           | a type is a type wherever it is written              |

Reported inside a suite as well as at the top of the file, so a helper written inside a `describe`
gets the same answer.

## Where it runs

`**/tests/**/*.spec.{ts,tsx}` and `**/*.spec.{ts,tsx}`.
