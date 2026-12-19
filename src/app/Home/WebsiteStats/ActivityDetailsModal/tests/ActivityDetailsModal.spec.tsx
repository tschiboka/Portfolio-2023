import { Test } from '@shared-components/Screen/tests'
import { ActivityDetailsModal } from '..'
import { BreakdownTableMocks } from '../../BreakdownTable/tests/BreakdownTable.mocks'

const { errorDetails, errorRow, messageDetails, messageRow, visitRow } = BreakdownTableMocks

describe('ActivityDetailsModal', () => {
    describe('Message', () => {
        it('should render the payload the message carries', () => {
            Test.Screen.Do.render({
                path: '/activity-details',
                children: (
                    <ActivityDetailsModal row={messageRow.build()} onClose={() => undefined} />
                ),
            })

            expect(Test.Overlay('Message Details').Get.dialog()).toHaveTextContent(
                messageDetails.message,
            )
        })

        it('should render who wrote the message and how to answer', () => {
            Test.Screen.Do.render({
                path: '/activity-details',
                children: (
                    <ActivityDetailsModal row={messageRow.build()} onClose={() => undefined} />
                ),
            })

            const dialog = Test.Overlay('Message Details').Get.dialog()
            expect(dialog).toHaveTextContent(messageDetails.name)
            expect(dialog).toHaveTextContent(messageDetails.email)
            expect(dialog).toHaveTextContent('N/A')
        })
    })

    describe('Error', () => {
        it('should render the error and its stack', () => {
            Test.Screen.Do.render({
                path: '/activity-details',
                children: <ActivityDetailsModal row={errorRow.build()} onClose={() => undefined} />,
            })

            expect(Test.Overlay('Error Details').Get.dialog()).toHaveTextContent(errorDetails.name)
            expect(Test.Overlay('Error Details').Get.dialog()).toHaveTextContent(errorDetails.stack)
        })

        it('should render what the failed call said', () => {
            Test.Screen.Do.render({
                path: '/activity-details',
                children: <ActivityDetailsModal row={errorRow.build()} onClose={() => undefined} />,
            })

            expect(Test.Overlay('Error Details').Get.dialog()).toHaveTextContent(
                errorDetails.message,
            )
        })
    })

    describe('Other types', () =>
        it('should say when the row carries nothing more', () => {
            Test.Screen.Do.render({
                path: '/activity-details',
                children: <ActivityDetailsModal row={visitRow.build()} onClose={() => undefined} />,
            })

            expect(Test.Overlay('Event Details').Get.dialog()).toHaveTextContent(
                'No additional details available for this event type.',
            )
        }))
})
