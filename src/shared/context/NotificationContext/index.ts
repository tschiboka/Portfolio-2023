import { NotificationContext } from './Notification.context'
import { NotificationProvider } from './Notification.provider'

export { NotificationConstants } from './Notification.constants'
export { NotificationContext } from './Notification.context'
export const Notifications = {
    useContext: NotificationContext.Use,
    Provider: NotificationProvider,
}
export type {
    Notification,
    NotificationContextValues,
    NotificationDraft,
} from './NotificationContext.types'
