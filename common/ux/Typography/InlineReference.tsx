import { Regexp } from '@common-utils'
import { Link } from '../Link'
import type { InlineReferenceProps } from './Typography.types'
import './Typography.styles.css'

/**
 * A reference marked where the text names it.
 *
 * @param props - what the element is given.
 * @example
 * <InlineReference />
 */
export const InlineReference = ({ reference, ariaLabel, className }: InlineReferenceProps) => {
    const cls = `typo-inline-ref${className ? ` ${className}` : ''}`
    const isExternalUrl = Regexp.ExternalUrl.test(reference.source)

    return isExternalUrl ? (
        <Link className={cls} href={reference.source} ariaLabel={ariaLabel}>
            [{reference.author}]
        </Link>
    ) : (
        <Link className={cls} to={reference.source} ariaLabel={ariaLabel}>
            [{reference.author}]
        </Link>
    )
}
