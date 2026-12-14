import { isDefined } from '@common-utils'
import { LoadingIndicatorAccessor } from './LoadingIndicator.accessor'
import { Accessor } from '../Accessor'

/**
 * The indicator a story draws, and the state it reports.
 */
export const LoadingIndicator = Object.assign(
    (label = 'Loading'): LoadingIndicatorAccessor => {
        const element = Accessor.screen.getByRole('progressbar', { name: label })
        return new LoadingIndicatorAccessor(element, `LoadingIndicator('${label}')`)
    },
    {
        Has: {
            isLoading: (label = 'Loading') =>
                isDefined(Accessor.screen.queryByRole('progressbar', { name: label })),
        },
    },
)
