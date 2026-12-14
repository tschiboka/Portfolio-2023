/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { StatusIconConstants } from './StatusIcon.constants'
import type { StatusIconProps } from './StatusIcon.types'
import './StatusIcon.styles.css'

/**
 * The pass-or-fail mark a table cell or a badge shows.
 *
 * @param props - which status to draw, and the name a screen reader reads for it.
 * @example
 * <StatusIcon status="success" ariaLabel="Up to date" />
 */
export const StatusIcon = ({ status, ariaLabel }: StatusIconProps) => {
    const Icon = StatusIconConstants[status]

    return <Icon className={`StatusIcon StatusIcon--${status}`} role="img" aria-label={ariaLabel} />
}
