/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import {
    Code,
    CodeText,
    Heading,
    Inline,
    LoadingIndicator,
    Main,
    Paragraph,
    Section,
} from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { LoadingIndicatorsCode } from './LoadingIndicators.code'
import { StoryNav } from '../StoryNav'

type LoadingIndicatorsProps = { path: string }

/**
 * The loading story: the spinner and the shapes it takes.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <LoadingIndicators path={path} />
 */
export const LoadingIndicators = ({ path }: LoadingIndicatorsProps) => (
    <Screen
        title="tschiboka | Loading Indicators"
        path={path}
        variant="app"
        pageName="Projects"
        sideMenu={<PageSideMenu />}
        hasContentNavigator
    >
        <Main>
            <StoryNav />
            <Heading as="h1">Loading Indicator</Heading>
            <Paragraph>
                The <CodeText>LoadingIndicator</CodeText> component renders a three-dot animated
                spinner. It only mounts when <CodeText>show</CodeText> is true and renders with{' '}
                <CodeText>role=&quot;progressbar&quot;</CodeText> for accessibility.
            </Paragraph>
            <Section>
                <Heading as="h2" id="basic-usage">
                    Basic Usage
                </Heading>
                <Paragraph>
                    Toggle visibility with the <CodeText>show</CodeText> prop. When false, the
                    component returns null.
                </Paragraph>
                <Inline gap="32">
                    <LoadingIndicator show />
                </Inline>
                <Code language="tsx" content={LoadingIndicatorsCode.Basic.show} />
                <Code language="tsx" content={LoadingIndicatorsCode.Basic.conditional} />
            </Section>
            <Section>
                <Heading as="h2" id="custom-color">
                    Custom Color
                </Heading>
                <Paragraph>
                    Override the dot color with the <CodeText>color</CodeText> prop. Accepts any
                    valid CSS color value.
                </Paragraph>
                <Inline gap="32">
                    <LoadingIndicator show color="var(--accent)" />
                    <LoadingIndicator show color="#ff6b6b" />
                    <LoadingIndicator show color="white" />
                </Inline>
                <Code language="tsx" content={LoadingIndicatorsCode.Color.custom} />
            </Section>
            <Section>
                <Heading as="h2" id="accessibility">
                    Accessibility
                </Heading>
                <Paragraph>
                    The default <CodeText>ariaLabel</CodeText> is{' '}
                    <CodeText>&quot;Loading&quot;</CodeText>. Override it to describe what is
                    loading for screen readers.
                </Paragraph>
                <Code language="tsx" content={LoadingIndicatorsCode.Accessibility.ariaLabel} />
            </Section>
        </Main>
    </Screen>
)
