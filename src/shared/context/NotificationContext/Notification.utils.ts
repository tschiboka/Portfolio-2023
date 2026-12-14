import { isDefined } from '@common-utils/Predicate'
import { NotificationConstants } from './Notification.constants'
import type { ApiFailureEvent } from '@common-utils/Query'
import type { NotificationDraft } from './NotificationContext.types'

/**
 * What the queue says about a failure the interceptor caught.
 *
 * @param event - the failure, as the interceptor classified it.
 * @returns the message to raise, carrying the answer and whatever the server said.
 */
const getFailureNotification = (event: ApiFailureEvent): NotificationDraft => {
    const face = NotificationConstants.failureFaces[event.kind]

    return {
        variant: face.variant,
        title: isDefined(event.title) ? event.title : face.title,
        message: isDefined(event.message) ? event.message : face.message,
        kind: face.kind,
        status: event.status,
        detail: isDefined(event.detail) ? event.detail : event.message,
        data: event.data,
    }
}

export const NotificationUtils = { getFailureNotification }
