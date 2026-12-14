import { describe, it, expect, vi, afterEach } from 'vitest'
import { act } from '@testing-library/react'
import { ToastMocks } from './Toast.mocks'
import { ToastTestUtils } from './Toast.spec.utils'
import { ToastConstants } from '../Toast.constants'
import { Toast } from '../index'

const { renderToast, renderStack } = ToastTestUtils

describe('Toast', () => {
    afterEach(() => vi.useRealTimers())

    describe('content', () => {
        it('should render the title', () =>
            expect(renderToast(ToastMocks.persistent).Get.title()).toBe(
                ToastMocks.persistent.title,
            ))

        it('should render the message', () =>
            expect(renderToast(ToastMocks.persistent).Get.message()).toBe(
                ToastMocks.persistent.message,
            ))

        it('should announce itself as an alert', () =>
            expect(renderToast(ToastMocks.persistent).node).toHaveAttribute('role', 'alert'))

        it('should render the kind and the status as pills', () =>
            expect(renderToast(ToastMocks.timed).Get.pills()).toEqual([
                ToastMocks.kindLabel,
                ToastMocks.statusLabel,
            ]))

        it('should render no pill where the toast carries none', () =>
            expect(renderToast(ToastMocks.plain).Get.pills()).toEqual([]))

        it('should render a kind without a status on its own', () =>
            expect(renderToast(ToastMocks.kindOnly).Get.pills()).toEqual([ToastMocks.kindLabel]))
    })

    describe('dismissal', () => {
        it('should render no close control without a handler', () =>
            expect(renderToast(ToastMocks.persistent).Has.closeControl()).toBe(false))

        it('should call the handler when the close control is pressed', async () => {
            const onDismiss = vi.fn()

            await renderToast({ ...ToastMocks.persistent, onDismiss }).Do.dismiss()

            expect(onDismiss).toHaveBeenCalledOnce()
        })
    })

    describe('expansion', () => {
        it('should render no toggle without a detail', () =>
            expect(renderToast(ToastMocks.persistent).Has.toggleLabel()).toBe(false))

        it('should call the handler when the toggle is pressed', async () => {
            const onToggle = vi.fn()

            await renderToast({ ...ToastMocks.timed, isExpanded: false, onToggle }).Do.expand()

            expect(onToggle).toHaveBeenCalledOnce()
        })

        it('should read Show less once expanded', () =>
            expect(
                renderToast({
                    ...ToastMocks.timed,
                    isExpanded: true,
                    onToggle: vi.fn(),
                }).Get.toggleLabel(),
            ).toBe(ToastConstants.labels.collapse))

        it('should keep the detail hidden while collapsed', () =>
            expect(
                renderToast({
                    ...ToastMocks.timed,
                    isExpanded: false,
                    onToggle: vi.fn(),
                }).Get.detail(),
            ).toBeNull())

        it('should show the detail once expanded', () =>
            expect(
                renderToast({
                    ...ToastMocks.timed,
                    isExpanded: true,
                    onToggle: vi.fn(),
                }).Get.detail(),
            ).toBe(ToastMocks.detailText))

        it('should show a detail that nothing can open', () =>
            expect(renderToast(ToastMocks.detailOnly).Get.detail()).toBe(ToastMocks.detailText))
    })

    describe('countdown', () => {
        it('should show the seconds left on a timed toast', () =>
            expect(renderToast(ToastMocks.timed).Get.countdown()).toBe(ToastMocks.countdownLabel))

        it('should show no countdown on a persistent toast', () =>
            expect(renderToast(ToastMocks.persistent).Get.countdown()).toBeNull())

        it('should count down while the toast is live', async () => {
            vi.useFakeTimers()
            const toast = renderToast({ ...ToastMocks.timed, dismissAfterMs: ToastMocks.shortMs })

            await act(() => vi.advanceTimersByTime(ToastMocks.oneSecondMs))

            expect(toast.Get.countdown()).toBe(ToastMocks.tickedLabel)
        })

        it('should keep counting while the toast is expanded', async () => {
            vi.useFakeTimers()
            const toast = renderToast({
                ...ToastMocks.timed,
                dismissAfterMs: ToastMocks.shortMs,
                isExpanded: true,
                onToggle: vi.fn(),
            })

            await act(() => vi.advanceTimersByTime(ToastMocks.oneSecondMs))

            expect(toast.Get.countdown()).toBe(ToastMocks.tickedLabel)
        })
    })

    describe('pausing', () => {
        it('should hold the countdown while the reader is on the toast', async () => {
            const onPause = vi.fn()

            await renderToast({ ...ToastMocks.timed, onPause }).Do.hover()

            expect(onPause).toHaveBeenCalled()
        })

        it('should release the countdown once the reader leaves', async () => {
            const onResume = vi.fn()
            const toast = renderToast({ ...ToastMocks.timed, onResume })

            await toast.Do.hover()
            await toast.Do.unhover()

            expect(onResume).toHaveBeenCalled()
        })
    })

    describe('ToastStack', () =>
        it('should draw the toasts it is given', () => {
            const stack = renderStack(<Toast.Item {...ToastMocks.plain} />)

            expect(stack.container.firstElementChild).toHaveClass('ToastStack')
            expect(stack.getByText(ToastMocks.plain.title)).toBeInTheDocument()
        }))
})
