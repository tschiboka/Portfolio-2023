import { isInstanceOf } from '@common-utils'
import { ToastAccessor } from './Toast.accessor'
import { Accessor } from '../Accessor'

/**
 * A toast as the alert region draws it, reached by the title it shows.
 *
 * @param title - its title, or a matcher over it.
 */
export const Toast = Object.assign(
    (title: string | RegExp): ToastAccessor => {
        const alert = Accessor.screen.getByText(title).closest('[role="alert"]')
        return new ToastAccessor(
            isInstanceOf(alert, HTMLElement) ? alert : null,
            `Toast('${String(title)}')`,
        )
    },
    {
        ByRole: (): ToastAccessor =>
            new ToastAccessor(Accessor.screen.getByRole('alert'), 'Toast.ByRole()'),
    },
)
