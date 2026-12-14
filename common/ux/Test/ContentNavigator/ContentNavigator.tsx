import { render } from '@testing-library/react'
import { ContentNavigatorAccessor } from './ContentNavigator.accessor'
import { Accessor } from '../Accessor'
import { ContentNavigator as ContentNavigatorComponent } from '../../ContentNavigator'
import type { ContentNavigatorProps } from './ContentNavigator.types'

/**
 * The table of contents a story opens, and the links it lists.
 *
 * @param label - the navigation's accessible name, where it has one.
 */
export const ContentNavigator = Object.assign(
    (label?: string): ContentNavigatorAccessor => {
        const element = label
            ? Accessor.screen.getByRole('navigation', { name: label })
            : Accessor.screen.getByRole('navigation')
        return new ContentNavigatorAccessor(
            element,
            label ? `ContentNavigator('${label}')` : 'ContentNavigator()',
        )
    },
    {
        Set: {
            mock: (props: ContentNavigatorProps) =>
                render(<ContentNavigatorComponent {...props} />),
        },
    },
)
