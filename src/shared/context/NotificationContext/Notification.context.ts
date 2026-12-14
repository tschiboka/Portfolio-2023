import { ContextBuilder, Functions } from '@common-utils'
import type { NotificationContextValues } from './NotificationContext.types'

/**
 * The queue of messages raised over the app, so a caller reports a failure without owning a surface.
 *
 * @default nothing on screen, with no-op setters
 */
export const NotificationContext = ContextBuilder.CreateContext<NotificationContextValues>(
    'Notification',
    {
        notifications: [],
        notify: Functions.noop,
        dismiss: Functions.noop,
        toggle: Functions.noop,
        pause: Functions.noop,
        resume: Functions.noop,
    },
)
