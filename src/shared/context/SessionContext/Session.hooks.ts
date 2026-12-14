import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Paths, Query } from '@common-utils'
import { SessionConstants } from './Session.constants'
import { SessionContext } from './Session.context'
import { SessionUtils } from './Session.utils'

/** Ends the session when the API refuses it, landing on Login carrying the reason and the way back. */
const useSessionEnded = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { endSession, hasEnded } = SessionContext.Use()

    useEffect(() => {
        if (hasEnded) return

        return void Query.ApiClient.onSessionEnded(() => {
            /* A later 401 would otherwise record Login itself as the way back. */
            if (location.pathname === Paths.Client.App.Login) return

            endSession()
            void navigate(SessionUtils.buildLoginPath(location), {
                state: { reason: SessionConstants.reason.Expired },
            })
        })
    }, [hasEnded, endSession, location, navigate])
}

export const SessionHooks = {
    useContext: SessionContext.Use,
    useSessionEnded,
}
