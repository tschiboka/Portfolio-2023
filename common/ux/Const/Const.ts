/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { ColorSign } from './ColorSign'
import { ConstConstants } from './Const.constants'
import { Breakpoint, Color, Spacing, ZIndex } from './Const.generated'

/**
 * Every visual value the app is built from: breakpoints, colours, the em scale, spacing, the
 * z-index each layer sits at, and the swatch a colour name is shown by.
 *
 * @example
 * style={{ zIndex: Const.ZIndex.sticky, color: Const.Color.accent }}
 */
export const Const = {
    Breakpoint,
    Color,
    ColorSign,
    Font: ConstConstants.font,
    Spacing,
    ZIndex,
}
