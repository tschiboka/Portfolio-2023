/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { SvgConstants } from '../Svg.constants'

/**
 * The tick a correct answer shows, drawn in the game's greens.
 *
 * @example
 * <CheckMark />
 */
export const CheckMark = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
        {/* Green square background */}
        <rect x="2" y="2" width="20" height="20" rx="4" fill={SvgConstants.greenBg} />
        {/* White checkmark */}
        <path
            d="M6 12l4 4 8-8"
            fill="none"
            stroke={SvgConstants.greenStroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)
