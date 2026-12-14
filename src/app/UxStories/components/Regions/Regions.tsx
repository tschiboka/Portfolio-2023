/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { FaChartBar, FaCog } from 'react-icons/fa'
import {
    Box,
    Code,
    CodeText,
    Card,
    Heading,
    Paragraph,
    Section,
    Dialog,
    Sidebar,
    Header,
    Main,
    Stack,
} from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { RegionsCode } from './Regions.code'
import { StoryNav } from '../StoryNav'

type RegionsProps = { path: string }

/**
 * The region story: every landmark element the library offers.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <Regions path={path} />
 */
export const Regions = ({ path }: RegionsProps) => (
    <Screen
        title="tschiboka | Regions"
        path={path}
        variant="app"
        pageName="Projects"
        sideMenu={<PageSideMenu />}
        hasContentNavigator
    >
        <Main ariaLabel="Regions story">
            <StoryNav />
            <Heading as="h1">Region</Heading>
            <Paragraph>
                <CodeText>Region</CodeText> is a unified structural primitive for all major UI
                containers. It provides a single consistent API with named wrappers for each use
                case: <CodeText>Card</CodeText>, <CodeText>Section</CodeText>,{' '}
                <CodeText>Dialog</CodeText>, <CodeText>Sidebar</CodeText>,{' '}
                <CodeText>Header</CodeText>, and <CodeText>Main</CodeText>.
            </Paragraph>
            <Box as="section">
                <Heading as="h2" id="card">
                    Card
                </Heading>
                <Paragraph>
                    A static container for grouping content. Renders as a{' '}
                    <CodeText>&lt;div&gt;</CodeText> with card-like styling.
                </Paragraph>
                <Stack.Vertical gap="16">
                    <Card ariaLabel="Basic card">
                        <Paragraph>Card content goes here.</Paragraph>
                    </Card>
                    <Card ariaLabel="Summary" title="Summary" icon={<FaChartBar />}>
                        <Paragraph>Monthly usage overview.</Paragraph>
                    </Card>
                </Stack.Vertical>
                <Code language="tsx" content={RegionsCode.Card.basic} />
                <Code language="tsx" content={RegionsCode.Card.withTitle} />
            </Box>
            <Box as="section">
                <Heading as="h2" id="section">
                    Section
                </Heading>
                <Paragraph>
                    Renders a semantic <CodeText>&lt;section&gt;</CodeText> element. When{' '}
                    <CodeText>expandable</CodeText> is set, the header becomes a toggle button.
                </Paragraph>
                <Stack.Vertical gap="16">
                    <Section title="Details" ariaLabel="Details">
                        <Paragraph>Section content is always visible.</Paragraph>
                    </Section>
                    <Section title="Advanced" expandable ariaLabel="Advanced" icon={<FaCog />}>
                        <Paragraph>This section can be toggled open and closed.</Paragraph>
                    </Section>
                    <Section title="Collapsed" expandable defaultOpen={false} ariaLabel="Collapsed">
                        <Paragraph>Starts collapsed — click the header to expand.</Paragraph>
                    </Section>
                </Stack.Vertical>
                <Code language="tsx" content={RegionsCode.Section.static} />
                <Code language="tsx" content={RegionsCode.Section.expandable} />
                <Code language="tsx" content={RegionsCode.Section.collapsed} />
            </Box>
            <Box as="section">
                <Heading as="h2" id="dialog">
                    Dialog
                </Heading>
                <Paragraph>
                    A <CodeText>role=&quot;dialog&quot;</CodeText> container styled for overlay use.
                    Renders as a <CodeText>&lt;div&gt;</CodeText> via the{' '}
                    <CodeText>dialog</CodeText> variant. cases. Pair with{' '}
                    <CodeText>Overlay</CodeText> for backdrop and focus trapping.
                </Paragraph>
                <Dialog ariaLabel="Confirm action">
                    <Paragraph>Are you sure you want to proceed?</Paragraph>
                </Dialog>
                <Code language="tsx" content={RegionsCode.Dialog.basic} />
            </Box>
            <Box as="section">
                <Heading as="h2" id="sidebar">
                    Sidebar
                </Heading>
                <Paragraph>
                    Renders as an <CodeText>&lt;aside&gt;</CodeText> element for persistent
                    navigational regions.
                </Paragraph>
                <Box
                    style={{
                        height: 120,
                        position: 'relative',
                        border: '1px solid var(--black-3)',
                        borderRadius: 6,
                    }}
                >
                    <Sidebar ariaLabel="App navigation">
                        <nav>
                            <Paragraph>Home</Paragraph>
                            <Paragraph>About</Paragraph>
                            <Paragraph>Contact</Paragraph>
                        </nav>
                    </Sidebar>
                </Box>
                <Code language="tsx" content={RegionsCode.Sidebar.basic} />
            </Box>
            <Box as="section">
                <Heading as="h2" id="header">
                    Header
                </Heading>
                <Paragraph>
                    Renders as a <CodeText>&lt;header&gt;</CodeText> element. Styled with fixed
                    positioning for top-level page headers.
                </Paragraph>
                <Box
                    style={{
                        position: 'relative',
                        height: 64,
                        border: '1px solid var(--black-3)',
                        borderRadius: 6,
                        overflow: 'hidden',
                    }}
                >
                    <Header ariaLabel="Site header" style={{ position: 'relative' }}>
                        <span>Logo</span>
                        <nav>Navigation links</nav>
                    </Header>
                </Box>
                <Code language="tsx" content={RegionsCode.Header.basic} />
            </Box>
            <Box as="section">
                <Heading as="h2" id="main">
                    Main
                </Heading>
                <Paragraph>
                    Renders as a <CodeText>&lt;main&gt;</CodeText> element for the primary content
                    region.
                </Paragraph>
                <Box
                    style={{
                        border: '1px solid var(--black-3)',
                        borderRadius: 6,
                        overflow: 'hidden',
                    }}
                >
                    <Main ariaLabel="Page content" style={{ padding: '1rem' }}>
                        <Heading as="h3">Welcome</Heading>
                        <Paragraph>Primary content area.</Paragraph>
                    </Main>
                </Box>
                <Code language="tsx" content={RegionsCode.Main.basic} />
            </Box>
            <Box as="section">
                <Heading as="h2" id="using-region-directly">
                    Using Region Directly
                </Heading>
                <Paragraph>
                    All named wrappers delegate to the base <CodeText>Region</CodeText> component.
                    You can also use <CodeText>Region</CodeText> directly with a{' '}
                    <CodeText>variant</CodeText> prop.
                </Paragraph>
                <Code language="tsx" content={RegionsCode.Region.direct} />
            </Box>
        </Main>
    </Screen>
)
