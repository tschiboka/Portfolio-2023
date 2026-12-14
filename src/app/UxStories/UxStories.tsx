/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Link, Main, Heading, Paragraph, Stack, Table } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { UxStoriesUtils } from './UxStories.utils'
import type { StoryRow } from './UxStories.types'
import './UxStories.styles.css'

type UxStoriesProps = {
    path: string
}

/**
 * The storybook index: every UI story the app can render.
 *
 * @param props - the page's path, which the screen shell takes.
 * @example
 * <UxStories path="/ux-stories" />
 */
export const UxStories = ({ path }: UxStoriesProps) => (
    <Screen
        title="tschiboka | Ux Stories"
        path={path}
        variant="app"
        pageName="UX Stories"
        sideMenu={<PageSideMenu />}
    >
        <Main>
            <Stack.Vertical gap="12">
                <Heading as="h1">UX Stories</Heading>
                <Paragraph>
                    This section showcases various UX components and patterns through interactive
                    stories. Each story demonstrates a specific component or design pattern in
                    action, allowing you to explore their features and behaviors in a real-world
                    context.
                </Paragraph>
                <div className="UxStories__table">
                    <Table<StoryRow>
                        ariaLabel="UX Stories"
                        data={UxStoriesUtils.getRows()}
                        columns={[
                            {
                                header: 'Component',
                                accessor: 'name',
                                width: '200px',
                                cell: (_val, { row }) => <Link to={row.path}>{row.name}</Link>,
                            },
                            { header: 'Description', accessor: 'description' },
                        ]}
                    />
                </div>
            </Stack.Vertical>
        </Main>
    </Screen>
)
