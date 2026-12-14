import { setupServer } from 'msw/node'

/**
 * The MSW server every spec that fakes a request listens on: one instance for the whole suite, so a
 * handler group registered by one spec is not re-created by the next.
 *
 * @example
 * beforeAll(() => Server.listen({ onUnhandledRequest: 'error' }))
 */
export const Server = setupServer()
