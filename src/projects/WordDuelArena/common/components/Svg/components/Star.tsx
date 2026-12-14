/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { SvgConstants } from '../Svg.constants'

type StarProps = {
    isFilled?: boolean
}

/**
 * The star a level is scored with, filled or outlined.
 *
 * @param props - whether the star is filled.
 * @example
 * <Star isFilled={false} />
 */
export const Star = ({ isFilled = true }: StarProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
        <polygon
            fill={isFilled ? SvgConstants.goldBright : 'none'}
            stroke={SvgConstants.goldOutline}
            strokeWidth="1.5"
            strokeLinejoin="round"
            points="12,2 14.472,9.236 22,9.236 16.764,14.472 19.236,22 12,16.764 4.764,22 7.236,14.472 2,9.236 9.528,9.236"
        />
    </svg>
)
