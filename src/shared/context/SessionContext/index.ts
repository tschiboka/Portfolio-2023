import { SessionHooks } from './Session.hooks'
import { SessionProvider } from './Session.provider'

export { SessionConstants } from './Session.constants'
export { SessionContext } from './Session.context'
export { SessionStorage } from './Session.storage'
export { SessionUtils } from './Session.utils'
export const Session = {
    useContext: SessionHooks.useContext,
    useSessionEnded: SessionHooks.useSessionEnded,
    Provider: SessionProvider,
}
export type { SessionContextValues } from './SessionContext.types'
