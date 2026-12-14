/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import type { HideProps } from '../Visibility.types'
import '../Visibility.styles.css'

/**
 * Its children, dropped at the widths it was given.
 *
 * @param props - the widths it goes away above or below.
 * @example
 * <Visibility.Hide below={768}><SideMenu /></Visibility.Hide>
 */
export const Hide = ({ above, below, children }: HideProps) => {
    const cls = [
        'visibility',
        above && `visibility--hide-above-${above}`,
        below && `visibility--hide-below-${below}`,
    ]
        .filter(Boolean)
        .join(' ')

    return <div className={cls}>{children}</div>
}
