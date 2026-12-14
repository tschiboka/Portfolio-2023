import { ProjectsConfig } from './Projects.config'
import { ProjectsUtils } from './Projects.utils'
import type { ProjectRoute } from './Projects.types'

/**
 * Every route the projects screens mount, read from their config.
 */
export const ProjectsRoutes: ProjectRoute[] = Object.values(ProjectsConfig).map((config) => ({
    path: config.path,
    element: ProjectsUtils.buildElement(config),
}))
