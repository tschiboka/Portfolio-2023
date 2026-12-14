/**
 * Builds the path a breadcrumb step links to, from the steps up to and including it.
 *
 * @param breadcrumbs - the path split into its steps.
 * @param index - the step the link belongs to.
 * @returns the path up to that step.
 */
const getBreadCrumbPath = (breadcrumbs: string[], index: number) =>
    '/' + breadcrumbs.filter((_, i) => i <= index).join('/')

export const BreadcrumbUtils = {
    getBreadCrumbPath,
}
