/** Duck-typed Mongo ObjectId (its toString() is a 24-char hex string) — no mongoose dep in tests. */
const buildObjectId = (hex: string) => ({ toString: () => hex })

export const ApiTransformersTestUtils = { buildObjectId }
