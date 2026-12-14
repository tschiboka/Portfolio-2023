/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import type { ShowProps } from '../Visibility.types'
import '../Visibility.styles.css'

/**
 * Its children, drawn only at the widths it was given.
 *
 * @param props - the widths it appears above or below.
 * @example
 * <Visibility.Show below={768}><MobileMenu /></Visibility.Show>
 */
export const Show = ({ above, below, children }: ShowProps) => {
    const cls = [
        'visibility',
        'visibility--hidden',
        above && `visibility--show-above-${above}`,
        below && `visibility--show-below-${below}`,
    ]
        .filter(Boolean)
        .join(' ')

    return <div className={cls}>{children}</div>
}
