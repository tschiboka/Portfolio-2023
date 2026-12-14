import { act, render } from '@testing-library/react'
import { Accessor } from '@common-ux/Test'
import { Notifications } from '../index'
import type { VoidFunction } from '@common-utils'
import type { NotificationContextValues } from '../NotificationContext.types'

/** Renders the provider with a probe, handing the live context back to the case. */
const renderNotifications = () => {
    const context = { current: undefined as unknown as NotificationContextValues }
    const Probe = () => {
        context.current = Notifications.useContext()
        return null
    }

    render(
        <Notifications.Provider>
            <Probe />
        </Notifications.Provider>,
    )

    return context
}

/** Runs a queue action inside `act`, so the toasts it changes are on screen afterwards. */
const run = (action: VoidFunction) => act(action)

/** Presses Escape at the window, the way a reader would. */
const pressEscape = async () => await Accessor.user.keyboard('{Escape}')

/** How many toasts are on screen right now. */
const countToasts = () => Accessor.screen.queryAllByRole('alert').length

/** Renders a reader of the queue with no provider above it, which must refuse to be read. */
const renderWithoutProvider = () => {
    const Probe = () => <span>{Notifications.useContext().notifications.length}</span>
    return render(<Probe />)
}

export const NotificationTestUtils = {
    renderNotifications,
    run,
    pressEscape,
    countToasts,
    renderWithoutProvider,
}
