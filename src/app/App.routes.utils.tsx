import type { AppRouteConfig } from './App.types'

/**
 * The element a route mounts.
 *
 * @param config - the route's component, and the props it takes.
 * @returns the element to mount.
 */
const buildElement = ({ Component, props }: AppRouteConfig) => <Component {...props} />

export const AppRoutesUtils = { buildElement }
