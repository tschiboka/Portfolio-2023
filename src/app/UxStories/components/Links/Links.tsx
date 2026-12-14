/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Code, CodeText, Heading, Inline, Link, Main, Paragraph, Section, Stack } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { LinksCode } from './Links.code'
import { StoryNav } from '../StoryNav'

type LinksProps = { path: string }

/**
 * The link story: internal links, external links and buttons that behave as one.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <Links path={path} />
 */
export const Links = ({ path }: LinksProps) => (
    <Screen
        title="tschiboka | Links"
        path={path}
        variant="app"
        pageName="Projects"
        sideMenu={<PageSideMenu />}
        hasContentNavigator
    >
        <Main>
            <StoryNav />
            <Heading as="h1">Link</Heading>
            <Paragraph>
                The <CodeText>Link</CodeText> component provides a polymorphic link that renders as
                a React Router <CodeText>{'<Link>'}</CodeText> for internal routes or a native{' '}
                <CodeText>{'<a>'}</CodeText> tag for external URLs. External links automatically
                open in a new tab with <CodeText>rel=&quot;noopener noreferrer&quot;</CodeText>.
            </Paragraph>
            <Section>
                <Heading as="h2" id="basic-usage">
                    Basic Usage
                </Heading>
                <Paragraph>
                    Use <CodeText>to</CodeText> for internal routes and <CodeText>href</CodeText>{' '}
                    for external URLs.
                </Paragraph>
                <Stack.Vertical gap="8">
                    <Inline gap="16">
                        <Link to="#">Internal route link</Link>
                        <Link href="https://github.com">External anchor link</Link>
                    </Inline>
                </Stack.Vertical>
                <Code language="tsx" content={LinksCode.Basic.asRoute} />
                <Code language="tsx" content={LinksCode.Basic.asAnchor} />
            </Section>
            <Section>
                <Heading as="h2" id="internal-vs-external">
                    Internal vs External
                </Heading>
                <Paragraph>
                    Links with <CodeText>to</CodeText> use React Router for client-side navigation.
                    Links with <CodeText>href</CodeText> render a standard anchor and automatically
                    set <CodeText>target=&quot;_blank&quot;</CodeText> and{' '}
                    <CodeText>rel=&quot;noopener noreferrer&quot;</CodeText>.
                </Paragraph>
                <Code language="tsx" content={LinksCode.Behaviour.external} />
                <Code language="tsx" content={LinksCode.Behaviour.internal} />
            </Section>
            <Section>
                <Heading as="h2" id="download">
                    Download
                </Heading>
                <Paragraph>
                    Pass <CodeText>download</CodeText> on anchor links to trigger a file download. A
                    string value overrides the filename.
                </Paragraph>
                <Code language="tsx" content={LinksCode.Download.file} />
            </Section>
            <Section>
                <Heading as="h2" id="accessibility">
                    Accessibility
                </Heading>
                <Paragraph>
                    Use <CodeText>ariaLabel</CodeText> when the link text alone doesn{"'"}t describe
                    the destination.
                </Paragraph>
                <Code language="tsx" content={LinksCode.Accessibility.ariaLabel} />
            </Section>
        </Main>
    </Screen>
)
