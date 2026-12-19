import { Overlay, Text } from '@common-ux'
import { ErrorContent, MessageContent } from './components'
import { ActivityDetailsModalSelectors } from './ActivityDetailsModal.selectors'
import { ActivityDetailsModalUtils } from './ActivityDetailsModal.utils'
import type { ActivityEventResource } from '@api/app'
import type { VoidFunction } from '@common-utils'

type ActivityDetailsModalProps = {
    row: ActivityEventResource
    onClose: VoidFunction
}

/**
 * The detail dialogue: the payload a row carries, or the line saying it carries none.
 *
 * @param props - the row to open, and the setter that closes it.
 * @example
 * <ActivityDetailsModal row={row} onClose={close} />
 */
export const ActivityDetailsModal = ({ row, onClose }: ActivityDetailsModalProps) => {
    const msgDetails = ActivityDetailsModalUtils.getMessageDetails(row)
    const errDetails = ActivityDetailsModalUtils.getErrorDetails(row)

    return (
        <Overlay.Modal
            title={ActivityDetailsModalSelectors.getTitle(row.type)}
            size="lg"
            mode={ActivityDetailsModalSelectors.getMode(row.type)}
            onClose={onClose}
        >
            {msgDetails && <MessageContent details={msgDetails} />}
            {errDetails && <ErrorContent details={errDetails} />}
            {!msgDetails && !errDetails && (
                <Text tone="muted" align="center">
                    No additional details available for this event type.
                </Text>
            )}
        </Overlay.Modal>
    )
}
