import { Test } from '@shared-components/Screen/tests'
import { ActivityDetailsModal } from '..'
import { BreakdownTableMocks } from '../../BreakdownTable/tests/BreakdownTable.mocks'

const { errorDetails, errorRow, messageDetails, messageRow, visitRow } = BreakdownTableMocks

describe('ActivityDetailsModal', () => {
    describe('Message', () =>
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
        }))

    describe('Error', () =>
        it('should render the error and its stack', () => {
            Test.Screen.Do.render({
                path: '/activity-details',
                children: <ActivityDetailsModal row={errorRow.build()} onClose={() => undefined} />,
            })

            expect(Test.Overlay('Error Details').Get.dialog()).toHaveTextContent(errorDetails.name)
            expect(Test.Overlay('Error Details').Get.dialog()).toHaveTextContent(errorDetails.stack)
        }))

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
