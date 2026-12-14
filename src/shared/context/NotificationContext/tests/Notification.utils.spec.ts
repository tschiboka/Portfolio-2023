import { NotificationMocks } from './Notification.mocks'
import { NotificationUtils } from '../Notification.utils'

describe('NotificationUtils', () => {
    it.each(NotificationMocks.raisedKinds)('should raise a %s failure', (kind) =>
        expect(NotificationUtils.getFailureNotification({ kind })).toBeDefined(),
    )

    it('should take the title and the detail the answer wrote', () => {
        const notification = NotificationUtils.getFailureNotification(NotificationMocks.richFailure)

        expect(notification).toMatchObject({
            title: NotificationMocks.richFailure.title,
            detail: NotificationMocks.richFailure.detail,
            data: NotificationMocks.richFailure.data,
        })
    })

    it('should carry the answer and what the server said', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.serverFailure,
        )

        expect(notification).toMatchObject({
            status: NotificationMocks.serverFailure.status,
            detail: NotificationMocks.serverFailure.message,
        })
    })
})
