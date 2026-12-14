/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Pill, Overline, Text, Button, Inline, Stack, Spacer, Section } from '@common-ux'
import { BlogSortBy } from '../../Blog.types'
import { ProjectsSelectors } from '../../../Projects'
import type { Dictionary, VoidFunction } from '@common-utils'
import type { Technology } from '../../../Projects'
import './BlogFilter.scss'

type BlogFilterProps = {
    selectedLanguages: Set<string>
    totalCount: number
    filteredCount: number
    onToggle: (language: string) => void
    onClear: VoidFunction
    sortedBy: BlogSortBy
    onSortBy: (sortBy: BlogSortBy) => void
}

/**
 * The blog's filters: the badges to keep, the order to read them in, and the counts they leave.
 *
 * @param props - the chosen badges, the two counts, and the handlers that change them.
 * @example
 * <BlogFilter selectedLanguages={chosen} totalCount={12} filteredCount={4} onToggle={toggle} onClear={clear} sortedBy={sort} onSortBy={setSort} />
 */
export const BlogFilter = ({
    selectedLanguages,
    totalCount,
    filteredCount,
    sortedBy,
    onClear,
    onToggle,
    onSortBy,
}: BlogFilterProps) => {
    const hasFilter = selectedLanguages.size > 0

    const languageGroups = ProjectsSelectors.technologies.reduce(
        (groups, tech) => {
            if (!tech.groupName) return groups
            if (!groups[tech.groupName]) groups[tech.groupName] = []
            groups[tech.groupName].push(tech)
            return groups
        },
        {} as Dictionary<Technology[]>,
    )

    return (
        <div className="BlogFilter">
            <Stack.Horizontal gap="32" className="BlogFilter__languages" wrap>
                {Object.keys(languageGroups).map((groupName) => (
                    <Stack.Vertical key={groupName} className="BlogFilter__groups">
                        <Overline>{groupName}</Overline>
                        <Spacer size="8" />
                        <Stack.Horizontal gap="8" wrap>
                            {languageGroups[groupName].map((tech) => {
                                const isActive = !hasFilter || selectedLanguages.has(tech.name)
                                return (
                                    <Pill
                                        key={tech.name}
                                        label={tech.name}
                                        color={ProjectsSelectors.getColourName(tech.name)}
                                        variant="solid"
                                        className={isActive ? '' : 'BlogFilter__pill--dimmed'}
                                        onClick={() => onToggle(tech.name)}
                                        ariaLabel={`Filter by ${tech.name}`}
                                    />
                                )
                            })}
                        </Stack.Horizontal>
                    </Stack.Vertical>
                ))}
            </Stack.Horizontal>
            <Spacer size="16" />
            <Section title="Sort by" expandable defaultOpen={false}>
                <Stack.Horizontal gap="32" wrap>
                    <Pill
                        label="Most Relevant"
                        color={sortedBy === 'mostRelevant' ? 'accent' : 'gray'}
                        onClick={() => onSortBy('mostRelevant')}
                    />
                    <Pill
                        label="Newest"
                        color={sortedBy === 'newest' ? 'accent' : 'gray'}
                        onClick={() => onSortBy('newest')}
                    />
                    <Pill
                        label="Oldest"
                        color={sortedBy === 'oldest' ? 'accent' : 'gray'}
                        onClick={() => onSortBy('oldest')}
                    />
                    <Pill
                        label="Most Liked"
                        color={sortedBy === 'mostLiked' ? 'accent' : 'gray'}
                        onClick={() => onSortBy('mostLiked')}
                    />
                    <Pill
                        label="Most Visited"
                        color={sortedBy === 'mostVisited' ? 'accent' : 'gray'}
                        onClick={() => onSortBy('mostVisited')}
                    />
                </Stack.Horizontal>
            </Section>
            <Spacer size="16" />
            <Stack.Horizontal justify="between" align="center">
                <Overline>
                    <Text tone="muted">
                        Showing <Text tone="info">{filteredCount} </Text> of {totalCount}
                    </Text>
                </Overline>
                {hasFilter && (
                    <Inline gap="12" align="center">
                        <Button variant="tertiary" size="sm" onClick={onClear}>
                            Clear
                        </Button>
                    </Inline>
                )}
            </Stack.Horizontal>
        </div>
    )
}
