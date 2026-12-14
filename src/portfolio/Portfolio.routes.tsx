import { PortfolioConfig } from './Portfolio.config'
import { PortfolioUtils } from './Portfolio.utils'
import type { PortfolioRoute } from './Portfolio.types'

/**
 * Every route the portfolio mounts, read from its config.
 */
export const PortfolioRoutes: PortfolioRoute[] = Object.values(PortfolioConfig).map((config) => ({
    path: config.path,
    element: PortfolioUtils.buildElement(config),
}))
