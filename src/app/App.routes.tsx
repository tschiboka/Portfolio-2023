import { AppConfig } from './App.config'
import { AppRoutesUtils } from './App.routes.utils'
import type { Dictionary } from '@common-utils'
import type { AppRoute } from './App.types'

/**
 * The paths the app mounts, each with the element its config describes.
 */
export const AppRoutes: Dictionary<AppRoute> = Object.fromEntries(
    Object.entries(AppConfig).map(([name, config]) => [
        name,
        { path: config.path, element: AppRoutesUtils.buildElement(config) },
    ]),
)
