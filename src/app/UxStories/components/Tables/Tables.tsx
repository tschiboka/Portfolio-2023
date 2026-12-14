/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { CodeText, Heading, Main, Paragraph } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import {
    Fundamentals,
    Controller,
    Filtering,
    CellRenderingDefaults,
    Responsive,
    Variants,
    Actions,
    Selection,
    Pagination,
    Sorting,
    Download,
    RefreshLoading,
    ColumnCustomization,
    Accessibility,
    AllFeaturesCombined,
} from './components'
import { StoryNav } from '../StoryNav'

type TablesProps = {
    path: string
}

/**
 * The table story index: every table feature, one story each.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <Tables path={path} />
 */
export const Tables = ({ path }: TablesProps) => (
    <Screen
        title="tschiboka | Tables"
        path={path}
        variant="app"
        pageName="Projects"
        sideMenu={<PageSideMenu />}
        hasContentNavigator
    >
        <Main>
            <StoryNav />
            <Heading as="h1">Tables</Heading>
            <Paragraph>
                The <CodeText>Table</CodeText> component renders data in a structured grid with
                support for custom cell renderers, breakpoints, default values, context passing, and
                accessibility props.
            </Paragraph>
            <Fundamentals />
            <Controller />
            <Filtering />
            <CellRenderingDefaults />
            <Responsive />
            <Variants />
            <Actions />
            <Selection />
            <Pagination />
            <Sorting />
            <Download />
            <RefreshLoading />
            <ColumnCustomization />
            <Accessibility />
            <AllFeaturesCombined />
        </Main>
    </Screen>
)
