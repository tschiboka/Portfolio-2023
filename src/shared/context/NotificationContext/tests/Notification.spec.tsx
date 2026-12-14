import { describe, it, expect, vi, afterEach } from 'vitest'
import { Test } from '@common-ux/Test'
import { NotificationMocks } from './Notification.mocks'
import { NotificationTestUtils } from './Notification.spec.utils'

const { renderNotifications, run, pressEscape, countToasts, renderWithoutProvider } =
    NotificationTestUtils

describe('NotificationProvider', () => {
    afterEach(() => vi.useRealTimers())

    it('should show a toast when one is raised', () => {
        const { current } = renderNotifications()

        run(() => current.notify(NotificationMocks.error))

        expect(Test.Toast(NotificationMocks.error.title).Get.message()).toBe(
            NotificationMocks.error.message,
        )
    })

    it('should keep each raised message as its own toast', () => {
        const { current } = renderNotifications()

        run(() => current.notify(NotificationMocks.error))
        run(() => current.notify(NotificationMocks.errorSecond))

        expect(countToasts()).toBe(2)
        expect(Test.Toast(NotificationMocks.error.title).Get.message()).toBe(
            NotificationMocks.error.message,
        )
        expect(Test.Toast(NotificationMocks.errorSecond.title).Get.message()).toBe(
            NotificationMocks.errorSecond.message,
        )
    })

    it('should clear an error once its minute is up', () => {
        vi.useFakeTimers()
        const { current } = renderNotifications()

        run(() => current.notify(NotificationMocks.error))
        run(() => vi.advanceTimersByTime(NotificationMocks.errorMs))

        expect(countToasts()).toBe(0)
    })

    it('should clear a timed toast once its time is up', () => {
        vi.useFakeTimers()
        const { current } = renderNotifications()

        run(() => current.notify(NotificationMocks.warning))
        run(() => vi.advanceTimersByTime(NotificationMocks.shortMs))

        expect(countToasts()).toBe(0)
    })

    it('should keep a toast that asks to wait for the reader', () => {
        vi.useFakeTimers()
        const { current } = renderNotifications()

        run(() => current.notify(NotificationMocks.warningPersistent))
        run(() => vi.advanceTimersByTime(NotificationMocks.longMs))

        expect(countToasts()).toBe(1)
    })

    it('should clear a toast when it is dismissed', () => {
        const queue = renderNotifications()

        run(() => queue.current.notify(NotificationMocks.error))
        run(() => queue.current.dismiss(queue.current.notifications[0].id))

        expect(countToasts()).toBe(0)
    })

    it('should keep counting while the detail is open', () => {
        vi.useFakeTimers()
        const queue = renderNotifications()

        run(() => queue.current.notify(NotificationMocks.warning))
        run(() => queue.current.toggle(queue.current.notifications[0].id, true))
        run(() => vi.advanceTimersByTime(NotificationMocks.shortMs))

        expect(countToasts()).toBe(0)
    })

    it('should clear the toast on Escape', async () => {
        const { current } = renderNotifications()

        run(() => current.notify(NotificationMocks.error))

        await pressEscape()

        expect(countToasts()).toBe(0)
    })

    it('should clear the one raised first on Escape', async () => {
        const { current } = renderNotifications()

        run(() => current.notify(NotificationMocks.error))
        run(() => current.notify(NotificationMocks.success))

        await pressEscape()

        expect(countToasts()).toBe(1)
        expect(Test.Toast(NotificationMocks.success.title).Get.message()).toBe(
            NotificationMocks.success.message,
        )
    })

    it('should do nothing on Escape with no toast on screen', async () => {
        renderNotifications()

        await pressEscape()

        expect(countToasts()).toBe(0)
    })
    it('should refuse to be read outside its provider', () =>
        expect(() => renderWithoutProvider()).toThrow(/Notification/))
})
