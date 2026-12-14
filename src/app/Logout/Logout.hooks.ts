import { useNavigate } from 'react-router-dom'
import { Paths } from '@common-utils'
import { Session, SessionStorage } from '@shared-context'

/**
 * What the logout screen reads: the session, and the call that ends it.
 */
export const LogoutHooks = {
    useLogout: () => {
        const navigate = useNavigate()
        const { setSession } = Session.useContext()

        return () => {
            SessionStorage.getInstance().drop()
            setSession(undefined)
            void navigate(Paths.Client.App.Home)
        }
    },
}
