/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import { produce } from 'immer'
import { MovePayload } from '@api/projects'
import { BroadcastService } from '../Broadcast.service'
import { markAliveByDevice, MoveService } from '../../../domain/session'
import { GameConstants, SessionConstants } from '../../../config/constants'
import type { MoveHandlerParams, SessionState } from '../../../WordDuelArena.types'

export const MoveHandlers = {
    move: ({ session, deviceId, payload }: MoveHandlerParams) => {
        const nextState = produce(session.state, (draft: SessionState) => {
            markAliveByDevice(draft, deviceId)
            MoveHandlers.applyMove(draft, deviceId, payload)
        })

        BroadcastService.commit(session, nextState)
    },
    applyMove: (draft: SessionState, deviceId: string, payload: unknown) => {
        if (draft.status !== SessionConstants.statuses.ACTIVE) return
        if (!draft.currentMatch || draft.currentMatch.status !== GameConstants.matchStatuses.ACTIVE)
            return

        MoveService.getSolutionState(draft, deviceId, payload as MovePayload)
    },
}
