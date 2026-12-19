import { WdaSessionStatuses } from '@api/projects'
import { DateTime } from '@common-utils'

/** Session statuses and the presence-loop timing, each in its own unit. */
export const SessionConstants = {
    statuses: WdaSessionStatuses,
    checkIntervalMs: DateTime.Units.Ms.fromSec(5),
    inactiveTimeoutMs: DateTime.Units.Ms.fromSec(30),
    /** A connection without ids is a policy violation; a bad device is our own code. */
    closeCodes: {
        missingIds: 1008,
        invalidDevice: 4001,
    },
}
