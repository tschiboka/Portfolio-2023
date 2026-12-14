/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { BlogCardConstants } from './BlogCard.constants'
import { ProjectsSelectors } from '../../../Projects'
import type { PillColor } from '@common-ux'

/**
 * The pill colour a badge is drawn in.
 *
 * @param badge - the badge's name.
 * @returns the colour it maps to, or `gray` where its name states none.
 */
const getPillColor = (badge: string): PillColor =>
    BlogCardConstants.pillColorMap[ProjectsSelectors.getColourName(badge)] ?? 'gray'

export const BlogCardSelectors = { getPillColor }
