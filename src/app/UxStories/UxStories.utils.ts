/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { stories } from './UxStories.data'
import type { StoryRow } from './UxStories.types'

/**
 * The index rows, one per story.
 *
 * @returns each story's name, its description, and the path that opens it.
 */
const getRows = (): StoryRow[] =>
    stories.map((story) => ({
        name: story.label,
        description: story.description ?? '',
        path: story.path,
    }))

export const UxStoriesUtils = { getRows }
