import type { ProjectType } from './Projects.types'

export const ProjectsDefaults = {
    // Set the filter to 'featured' to switch this page to a portfolio
    defaultFilter: 'all',
    typeDisplayNames: {
        featured: 'Featured',
        complete: 'Complete',
        inProgress: 'In Progress',
        archived: 'Archived',
    } satisfies Record<ProjectType, string>,
}
