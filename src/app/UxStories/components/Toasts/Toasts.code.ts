export const ToastsCode = {
    Imports: {
        pieces: `import { Toast } from '@common-ux'
import { Notifications } from '@shared-context'`,
    },
    Variants: {
        all: `<Toast.Item title="Something went wrong" message="Failed to load home" variant="error" />
<Toast.Item title="Connection lost" message="Trying again, so hold on." variant="warning" />
<Toast.Item title="Not allowed" message="GET /api/settings refused" variant="info" />
<Toast.Item title="Saved" message="PUT /api/settings completed" variant="success" />`,
    },
    Pills: {
        none: `<Toast.Item title="No pills" message="The title and the message alone." />`,
        kind: `<Toast.Item title="Kind alone" message="What failed." kind="NETWORK" />`,
        status: `<Toast.Item
    title="Status alone"
    message="The answer as the server worded it."
    status="503 Service Unavailable"
/>`,
        both: `<Toast.Item
    title="Kind and status"
    message="What failed, and what came back."
    kind="SERVER"
    status="500 Internal Server Error"
/>`,
    },
    Timing: {
        waits: `{/* No dismissAfterMs: it stays until something clears it. */}
<Toast.Item title="Saved" message="PUT /api/settings completed" variant="success" />`,
        timed: `{/* Thirty seconds, a countdown and a bar along the card's edge. */}
<Toast.Item
    title="Saved"
    message="PUT /api/settings completed"
    variant="success"
    dismissAfterMs={30000}
/>`,
        held: `{/* Open, and still counting down while the reader reads it. */}
<Toast.Item
    title="Saved"
    message="PUT /api/settings completed"
    variant="success"
    dismissAfterMs={30000}
    isExpanded
/>`,
        owner: `const { notify } = Notifications.useContext()

{/* The queue owns the timer: hover and focus call pause and resume for it. */}
notify({
    variant: 'success',
    title: 'Saved',
    message: 'PUT /api/settings completed',
    dismissAfterMs: 10000,
})`,
    },
    Detail: {
        collapsible: `const [isExpanded, setIsExpanded] = useState(true)

<Toast.Item
    title="Something went wrong"
    message="Failed to load home"
    kind="SERVER"
    status="500 Internal Server Error"
    detail={'CastError: Cast to ObjectId failed for value "home" at path "_id"'}
    isExpanded={isExpanded}
    onToggle={() => setIsExpanded((current) => !current)}
/>`,
        alwaysOpen: `{/* No onToggle, so the detail has no way to hide and is always shown. */}
<Toast.Item
    title="Something went wrong"
    message="Failed to load home"
    detail={'CastError: Cast to ObjectId failed for value "home" at path "_id"'}
/>`,
    },
    Actions: {
        withDismiss: `<Toast.Item
    title="Session ended"
    message="Sign in again to carry on."
    variant="info"
    onDismiss={dismiss}
    actions={
        <>
            <Button size="sm" onClick={signInAgain}>Sign in</Button>
            <Button size="sm" variant="secondary" onClick={dismiss}>Later</Button>
        </>
    }
/>`,
        withoutDismiss: `{/* No onDismiss: the card carries no close button. */}
<Toast.Item title="Saved" message="PUT /api/settings completed" variant="success" />`,
    },
    Stack: {
        manual: `{/* The column itself. The app already mounts one through Notifications.Provider. */}
<Toast.Stack>
    <Toast.Item title="Something went wrong" message="Failed to load home" />
    <Toast.Item title="Saved" message="PUT /api/settings completed" variant="success" />
</Toast.Stack>`,
    },
    Notifications: {
        consumer: `const { notify, dismiss } = Notifications.useContext()

notify({
    variant: 'error',
    title: 'Something went wrong',
    message: 'Failed to load home',
    kind: 'SERVER',
    status: '500 Internal Server Error',
    detail: 'CastError: Cast to ObjectId failed for value "home" at path "_id"',
})

dismiss(notifications[0].id)`,
        provider: `{/* Mounted once, above the router, so every screen raises into the same column. */}
<Notifications.Provider>
    <RouterProvider router={router} />
</Notifications.Provider>`,
        queue: `const { notifications, dismiss } = Notifications.useContext()

{notifications.map(({ id, title }) => (
    <span key={id}>{title}</span>
))}

{/* Escape clears the oldest, which is the one at the top of the column. */}
{/* Every raise is its own toast, and Escape clears the oldest of them. */}`,
    },
    Sandbox: {
        request: `const { mutate: sendSandboxCase } = ToastsQueries.Sandbox.useGet()

<Button size="sm" onClick={() => sendSandboxCase('server')}>
    Server error
</Button>`,
        query: `const useGet = () => {
    const { notify } = Notifications.useContext()

    return useMutation({
        mutationFn: (sandboxCase) =>
            new Query.RequestBuilder('Sandbox')
                .setSubpath(sandboxCase)
                .build()
                .get(),
        onSuccess: (response) =>
            notify({
                variant: 'success',
                title: ClientMessage.Success.Verified('round trip'),
                message: 'The ' + response.data.case + ' case answered',
                kind: 'OK',
                status: response.status + ' ' + response.statusText,
            }),
    })
}`,
    },
}
