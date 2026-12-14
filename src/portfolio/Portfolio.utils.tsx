/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Suspense } from 'react'
import type { PortfolioRouteConfig } from './Portfolio.types'

/**
 * The element a route renders, suspended where the config asks for a fallback.
 *
 * @param config - the route's component, its props, and its fallback.
 * @returns the element to mount.
 */
const buildElement = ({ Component, props, fallback }: PortfolioRouteConfig) => {
    const element = <Component {...props} />

    return fallback ? <Suspense fallback={<div>Loading...</div>}>{element}</Suspense> : element
}

export const PortfolioUtils = { buildElement }
