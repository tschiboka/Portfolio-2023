/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import { BroadcastService } from '../Broadcast.service'
import { initialiseSession, LevelService } from '../../../domain/session'
import type { Session } from '../../../WordDuelArena.types'

export const JoinHandlers = {
    join: async ({ session, deviceId }: { session: Session; deviceId: string }) => {
        const nextStateSessionInit = initialiseSession(session.state, deviceId)
        const nextStateLevelInit = await LevelService.initialise(nextStateSessionInit)
        BroadcastService.commit(session, nextStateLevelInit, deviceId)
    },
}
