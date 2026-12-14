/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useForm } from 'react-hook-form'
import { AccessGuard } from '@shared-components/AccessGuard'
import {
    Button,
    Code,
    CodeText,
    Form,
    Heading,
    Main,
    Paragraph,
    Section,
    Stack,
    Text,
} from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { Guards } from './AccessGuards.data'
import { AccessGuardsCode } from './AccessGuards.code'
import { StoryNav } from '../StoryNav'

type AccessGuardsProps = { path: string }

/**
 * The access guard story: what each guard hides, and how it decides.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <AccessGuards path={path} />
 */
export const AccessGuards = ({ path }: AccessGuardsProps) => {
    const { control } = useForm({
        defaultValues: {
            hiddenInput: '',
            visibleInput: '',
            disabledInput: '',
            softDisabledInput: '',
            tooltipInput: '',
        },
    })

    return (
        <Screen
            title="tschiboka | Access Guards"
            path={path}
            variant="app"
            pageName="Projects"
            sideMenu={<PageSideMenu />}
            hasContentNavigator
        >
            <Main>
                <StoryNav />
                <Heading as="h1">AccessGuards</Heading>
                <Paragraph>
                    AccessGuards are a utility I created to manage access control in my
                    applications. They allow me to define granulated access rules based on user
                    roles, permissions, or any other criteria. This helps ensure that only
                    authorized users can access certain features or perform specific actions.
                </Paragraph>
                <Section>
                    <Heading as="h3" id="hidden-mode">
                        Hidden Mode
                    </Heading>
                    <Paragraph>
                        The guarded content below is completely removed from the DOM:
                    </Paragraph>
                    <Stack.Horizontal gap="24">
                        <AccessGuard guards={Guards.hiddenGuard}>
                            <Text>This text is hidden</Text>
                        </AccessGuard>
                        <AccessGuard guards={Guards.hiddenGuard}>
                            <Paragraph>This paragraph is hidden</Paragraph>
                        </AccessGuard>
                        <AccessGuard guards={Guards.hiddenGuard}>
                            <Button>This button is hidden</Button>
                        </AccessGuard>
                        <AccessGuard guards={Guards.hiddenGuard}>
                            <Form.Input
                                name="hiddenInput"
                                control={control}
                                type="text"
                                placeholder="This input is hidden"
                            />
                        </AccessGuard>
                    </Stack.Horizontal>
                    <Code language="tsx" content={AccessGuardsCode.hidden} />
                </Section>
                <Section>
                    <Heading as="h3" id="visible-mode">
                        Visible Mode
                    </Heading>
                    <Paragraph>
                        The guarded content renders normally (access denied, but mode is visible):
                    </Paragraph>
                    <Stack.Horizontal gap="24" align="center">
                        <AccessGuard guards={Guards.visibleGuard}>
                            <Text>This text is visible</Text>
                        </AccessGuard>
                        <AccessGuard guards={Guards.visibleGuard}>
                            <Paragraph>This paragraph is visible</Paragraph>
                        </AccessGuard>
                        <AccessGuard guards={Guards.visibleGuard}>
                            <Button>This button is visible</Button>
                        </AccessGuard>
                        <AccessGuard guards={Guards.visibleGuard}>
                            <Form.Input
                                name="visibleInput"
                                control={control}
                                type="text"
                                placeholder="This input is visible"
                            />
                        </AccessGuard>
                    </Stack.Horizontal>
                    <Code language="tsx" content={AccessGuardsCode.visible} />
                </Section>
                <Section>
                    <Heading as="h3" id="disabled-mode">
                        Disabled Mode
                    </Heading>
                    <Paragraph>
                        The content is shown but faded out and non-interactive (hover for reason):
                    </Paragraph>
                    <Stack.Horizontal gap="24" align="center">
                        <AccessGuard guards={Guards.disabledGuard}>
                            <Text>This text is disabled</Text>
                        </AccessGuard>
                        <AccessGuard guards={Guards.disabledGuard}>
                            <Paragraph>This paragraph is disabled</Paragraph>
                        </AccessGuard>
                        <AccessGuard guards={Guards.disabledGuard}>
                            <Button>This button is disabled</Button>
                        </AccessGuard>
                        <AccessGuard guards={Guards.disabledGuard}>
                            <Form.Input
                                name="disabledInput"
                                control={control}
                                type="text"
                                placeholder="This input is disabled"
                            />
                        </AccessGuard>
                    </Stack.Horizontal>
                    <Code language="tsx" content={AccessGuardsCode.disabled} />
                </Section>
                <Section>
                    <Heading as="h3" id="soft-disabled-mode">
                        Soft-Disabled Mode
                    </Heading>
                    <Paragraph>
                        The content appears faded but clickable — clicking opens a popup dialog:
                    </Paragraph>
                    <Stack.Horizontal gap="24" align="center">
                        <AccessGuard guards={Guards.softDisabledGuard}>
                            <Text>Click this text for info</Text>
                        </AccessGuard>
                        <AccessGuard guards={Guards.softDisabledGuard}>
                            <Paragraph>Click this paragraph for info</Paragraph>
                        </AccessGuard>
                        <AccessGuard guards={Guards.softDisabledGuard}>
                            <Button>Click this button for info</Button>
                        </AccessGuard>
                        <AccessGuard guards={Guards.softDisabledGuard}>
                            <Form.Input
                                name="softDisabledInput"
                                control={control}
                                type="text"
                                placeholder="Click this input for info"
                            />
                        </AccessGuard>
                    </Stack.Horizontal>
                    <Code language="tsx" content={AccessGuardsCode.softDisabled} />
                </Section>
                <Section>
                    <Heading as="h3" id="tooltip-mode">
                        Tooltip Mode
                    </Heading>
                    <Paragraph>
                        The content is faded and non-interactive — hover to see the tooltip:
                    </Paragraph>
                    <Stack.Horizontal gap="24" align="center">
                        <AccessGuard guards={Guards.tooltipGuard}>
                            <Text>Hover this text for tooltip</Text>
                        </AccessGuard>
                        <AccessGuard guards={Guards.tooltipGuard}>
                            <Paragraph>Hover this paragraph for tooltip</Paragraph>
                        </AccessGuard>
                        <AccessGuard guards={Guards.tooltipGuard}>
                            <Button>Hover this button for tooltip</Button>
                        </AccessGuard>
                        <AccessGuard guards={Guards.tooltipGuard}>
                            <Form.Input
                                name="tooltipInput"
                                control={control}
                                type="text"
                                placeholder="Hover this input for tooltip"
                            />
                        </AccessGuard>
                    </Stack.Horizontal>
                    <Code language="tsx" content={AccessGuardsCode.tooltip} />
                </Section>
                <Section>
                    <Heading as="h3" id="condition-types">
                        Condition Types
                    </Heading>
                    <Paragraph>
                        Guards support three condition types: <CodeText>capability</CodeText>,{' '}
                        <CodeText>feature</CodeText>, and <CodeText>custom</CodeText>. Use{' '}
                        <CodeText>unless</CodeText> instead of <CodeText>when</CodeText> to invert
                        the condition.
                    </Paragraph>
                    <Code language="tsx" content={AccessGuardsCode.conditionTypes} />
                </Section>
            </Main>
        </Screen>
    )
}
