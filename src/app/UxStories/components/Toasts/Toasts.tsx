/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useState } from 'react'
import {
    Button,
    Code,
    CodeText,
    Heading,
    Main,
    Paragraph,
    Section,
    Stack,
    Table,
    Toast,
} from '@common-ux'
import { Notifications } from '@shared-context'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { ToastsCode } from './Toasts.code'
import { ToastsData } from './Toasts.data'
import { ToastsQueries } from './Toasts.queries'
import { StoryNav } from '../StoryNav'
import type { TableColumn } from '@common-ux'
import type { ToastPropRow } from './Toasts.types'

type ToastsProps = { path: string }

/**
 * The toast story: the card in every prop combination, and the queue that raises it.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <Toasts path={path} />
 */
export const Toasts = ({ path }: ToastsProps) => {
    const { notifications, notify, dismiss } = Notifications.useContext()
    const [isDetailOpen, setIsDetailOpen] = useState(true)
    const [isActionToastShown, setIsActionToastShown] = useState(true)

    const propColumns: TableColumn<ToastPropRow>[] = [
        { header: 'Prop', accessor: 'name', width: '190px' },
        { header: 'Type', accessor: 'type', width: '220px' },
        { header: 'Default', accessor: 'defaultValue', width: '130px' },
        { header: 'Description', accessor: 'description' },
    ]

    const sendBothErrors = () => {
        notify(ToastsData.errorPair.first)
        notify(ToastsData.errorPair.second)
    }

    const removeErrors = () =>
        notifications.filter(({ variant }) => variant === 'error').forEach(({ id }) => dismiss(id))

    const sendSandboxCase = ToastsQueries.Sandbox.useGet().mutate

    return (
        <Screen
            title="tschiboka | Toasts"
            path={path}
            variant="app"
            pageName="Projects"
            sideMenu={<PageSideMenu />}
            hasContentNavigator
        >
            <Main>
                <StoryNav />
                <Heading as="h1">Toasts</Heading>
                <Paragraph>
                    A <CodeText>Toast</CodeText> is one transient message shown over the page rather
                    than inside it. <CodeText>Toast.Item</CodeText> is the card,{' '}
                    <CodeText>Toast.Stack</CodeText> is the column it sits in, and{' '}
                    <CodeText>Notifications</CodeText> is the queue the app raises into: one toast
                    per raise, each cleared once it has been read or its time is up.
                </Paragraph>
                <Code language="tsx" content={ToastsCode.Imports.pieces} />
                <Heading as="h2" id="item">
                    Toast.Item
                </Heading>
                <Section>
                    <Heading as="h3">Props</Heading>
                    <Paragraph>
                        <CodeText>title</CodeText> and <CodeText>message</CodeText> are the only
                        required props. Everything else changes how the card reads, how long it
                        stays, or what the reader may do with it.
                    </Paragraph>
                    <Table<ToastPropRow>
                        ariaLabel="Toast.Item props"
                        data={ToastsData.itemProps}
                        columns={propColumns}
                    />
                </Section>
                <Section>
                    <Heading as="h3">Variants</Heading>
                    <Paragraph>
                        Four variants, each with its own icon, its own colour, and its own pill
                        colour. <CodeText>error</CodeText> is the default.
                    </Paragraph>
                    <Stack.Horizontal gap="16" wrap style={{ alignItems: 'flex-start' }}>
                        {ToastsData.variantCases.map(({ variant, title, message }) => (
                            <Toast.Item
                                key={variant}
                                variant={variant}
                                title={title}
                                message={message}
                            />
                        ))}
                    </Stack.Horizontal>
                    <Code language="tsx" content={ToastsCode.Variants.all} />
                </Section>
                <Section>
                    <Heading as="h3">Kind and status</Heading>
                    <Paragraph>
                        <CodeText>kind</CodeText> names what failed, in the one category colour
                        every kind pill wears; <CodeText>status</CodeText> carries the answer as the
                        server worded it, in the variant&apos;s colour. Either, both or neither may
                        be given.
                    </Paragraph>
                    <Stack.Horizontal gap="16" wrap style={{ alignItems: 'flex-start' }}>
                        {ToastsData.pillCases.map((pill) => (
                            <Toast.Item
                                key={pill.key}
                                title={pill.title}
                                message={pill.message}
                                kind={pill.kind}
                                status={pill.status}
                            />
                        ))}
                    </Stack.Horizontal>
                    <Code language="tsx" content={ToastsCode.Pills.none} />
                    <Code language="tsx" content={ToastsCode.Pills.kind} />
                    <Code language="tsx" content={ToastsCode.Pills.status} />
                    <Code language="tsx" content={ToastsCode.Pills.both} />
                </Section>
                <Section>
                    <Heading as="h3">Timing</Heading>
                    <Paragraph>
                        Without <CodeText>dismissAfterMs</CodeText> a toast waits for the reader.
                        Given one, it counts down, draws the bar along its bottom edge, and holds
                        the countdown still while the pointer or focus is on it: coming on to it
                        calls <CodeText>onPause</CodeText>, and leaving calls{' '}
                        <CodeText>onResume</CodeText>.
                    </Paragraph>
                    <Paragraph>
                        A card drawn on its own has nobody to clear it, so these three show the
                        countdown run out and stay where they are. In the app the queue below is the
                        owner, and it clears the card when the countdown ends.
                    </Paragraph>
                    <Stack.Horizontal gap="16" wrap style={{ alignItems: 'flex-start' }}>
                        <Toast.Item
                            title="Waits for the reader"
                            message="No dismissAfterMs, so no countdown and no bar."
                        />
                        <Toast.Item
                            title="Thirty seconds"
                            message="A countdown and a bar that runs its length."
                            variant="success"
                            dismissAfterMs={30000}
                        />
                        <Toast.Item
                            title="Held open"
                            message="Expanded, and still counting down."
                            variant="success"
                            dismissAfterMs={30000}
                            isExpanded
                        />
                    </Stack.Horizontal>
                    <Code language="tsx" content={ToastsCode.Timing.waits} />
                    <Code language="tsx" content={ToastsCode.Timing.timed} />
                    <Code language="tsx" content={ToastsCode.Timing.held} />
                    <Code language="tsx" content={ToastsCode.Timing.owner} />
                </Section>
                <Section>
                    <Heading as="h3">Detail</Heading>
                    <Paragraph>
                        <CodeText>detail</CodeText> carries the answer itself. Given an{' '}
                        <CodeText>onToggle</CodeText> it arrives open and folds away behind a link;
                        given none, there is nothing to open with and it is always shown.
                    </Paragraph>
                    <Stack.Horizontal gap="16" wrap style={{ alignItems: 'flex-start' }}>
                        <Toast.Item
                            title="Collapsible detail"
                            message="Failed to load home."
                            variant="error"
                            kind="SERVER"
                            status="500 Internal Server Error"
                            detail='CastError: Cast to ObjectId failed for value "home" at path "_id"'
                            isExpanded={isDetailOpen}
                            onToggle={() => setIsDetailOpen((current) => !current)}
                        />
                        <Toast.Item
                            title="Always open"
                            message="Failed to load home."
                            detail='CastError: Cast to ObjectId failed for value "home" at path "_id"'
                        />
                    </Stack.Horizontal>
                    <Code language="tsx" content={ToastsCode.Detail.collapsible} />
                    <Code language="tsx" content={ToastsCode.Detail.alwaysOpen} />
                </Section>
                <Section>
                    <Heading as="h3">Actions and dismissal</Heading>
                    <Paragraph>
                        <CodeText>actions</CodeText> draws buttons under the message;{' '}
                        <CodeText>onDismiss</CodeText> draws the close button in the corner. Either
                        may appear without the other.
                    </Paragraph>
                    <Stack.Horizontal gap="16" wrap style={{ alignItems: 'flex-start' }}>
                        {isActionToastShown ? (
                            <Toast.Item
                                title="Session ended"
                                message="Sign in again to carry on."
                                variant="info"
                                onDismiss={() => setIsActionToastShown(false)}
                                actions={
                                    <>
                                        <Button
                                            size="sm"
                                            onClick={() => setIsActionToastShown(false)}
                                        >
                                            Sign in
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            onClick={() => setIsActionToastShown(false)}
                                        >
                                            Later
                                        </Button>
                                    </>
                                }
                            />
                        ) : (
                            <Button size="sm" onClick={() => setIsActionToastShown(true)}>
                                Show the toast again
                            </Button>
                        )}
                        <Toast.Item
                            title="No close button"
                            message="Without onDismiss there is nothing to click away."
                            variant="success"
                        />
                    </Stack.Horizontal>
                    <Code language="tsx" content={ToastsCode.Actions.withDismiss} />
                    <Code language="tsx" content={ToastsCode.Actions.withoutDismiss} />
                </Section>
                <Heading as="h2" id="stack">
                    Toast.Stack
                </Heading>
                <Section>
                    <Paragraph>
                        The column every toast is drawn in: fixed to the top right corner, above
                        every other layer. The app mounts one through{' '}
                        <CodeText>Notifications.Provider</CodeText>, so a screen never draws its
                        own.
                    </Paragraph>
                    <Table<ToastPropRow>
                        ariaLabel="Toast.Stack props"
                        data={ToastsData.stackProps}
                        columns={propColumns}
                    />
                    <Code language="tsx" content={ToastsCode.Stack.manual} />
                </Section>
                <Heading as="h2" id="notifications">
                    Notifications
                </Heading>
                <Section>
                    <Heading as="h3">Raising a message</Heading>
                    <Paragraph>
                        <CodeText>Notifications.useContext()</CodeText> hands a screen{' '}
                        <CodeText>notify</CodeText> and <CodeText>dismiss</CodeText>. Raise one
                        below and read it in the corner: every message is its own toast, stacked
                        under the ones before it. Escape clears the oldest, which is the one at the
                        top of the column.
                    </Paragraph>
                    <Stack.Horizontal gap="12" wrap>
                        {ToastsData.raiseCases.map(({ label, notification }) => (
                            <Button
                                key={label}
                                size="sm"
                                variant="secondary"
                                onClick={() => notify(notification)}
                            >
                                {label}
                            </Button>
                        ))}
                        <Button size="sm" variant="secondary" onClick={sendBothErrors}>
                            Raise two errors
                        </Button>
                        <Button size="sm" variant="secondary" onClick={removeErrors}>
                            Clear the errors
                        </Button>
                    </Stack.Horizontal>
                    <Paragraph>
                        {notifications.length
                            ? `On screen now: ${notifications.map(({ variant }) => variant).join(', ')}.`
                            : 'Nothing is on screen now.'}
                    </Paragraph>
                    <Code language="tsx" content={ToastsCode.Notifications.consumer} />
                    <Code language="tsx" content={ToastsCode.Notifications.provider} />
                    <Paragraph>
                        A failure the interceptor catches is raised without anyone asking: a
                        network, server or forbidden answer becomes a toast, unless the caller asked
                        for the answer and words it itself — bad credentials, bad fields. A 401 is
                        the exception, because the session ending navigates to Login and Login says
                        why.
                    </Paragraph>
                </Section>
                <Section>
                    <Heading as="h3">The queue</Heading>
                    <Paragraph>
                        Every variant clears itself: an error after a minute, a warning, an info and
                        a success after thirty seconds. A notification may set its own{' '}
                        <CodeText>dismissAfterMs</CodeText> to override that, and{' '}
                        <CodeText>null</CodeText> to wait for the reader regardless of its variant.
                    </Paragraph>
                    <Table<ToastPropRow>
                        ariaLabel="Notification props"
                        data={ToastsData.notificationProps}
                        columns={propColumns}
                    />
                    <Paragraph>
                        What the context carries, for a screen that wants to show the queue rather
                        than only raise into it:
                    </Paragraph>
                    <Table<ToastPropRow>
                        ariaLabel="Notifications context values"
                        data={ToastsData.queueProps}
                        columns={propColumns}
                    />
                    <Code language="tsx" content={ToastsCode.Notifications.queue} />
                </Section>
                <Heading as="h2" id="sandbox">
                    Real requests
                </Heading>
                <Section>
                    <Paragraph>
                        Every button sends a real request to <CodeText>/api/sandbox/:case</CodeText>
                        . A 200 is raised by the hook that sent it; a failure is raised by the
                        interceptor, unless the request called <CodeText>skipToast()</CodeText>.
                    </Paragraph>
                    <Stack.Vertical gap="12">
                        {ToastsData.sandboxCases.map(({ label, route, note }) => (
                            <Stack.Horizontal
                                key={route}
                                gap="12"
                                wrap
                                style={{ alignItems: 'center' }}
                            >
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={() => sendSandboxCase(route)}
                                >
                                    {label}
                                </Button>
                                <Paragraph>{note}</Paragraph>
                            </Stack.Horizontal>
                        ))}
                    </Stack.Vertical>
                    <Code language="tsx" content={ToastsCode.Sandbox.request} />
                    <Code language="tsx" content={ToastsCode.Sandbox.query} />
                </Section>
            </Main>
        </Screen>
    )
}
