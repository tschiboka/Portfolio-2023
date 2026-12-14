import { Const } from '@common-ux'
import type { CSSProperties } from 'react'

/** Icon theme values for the breakdown email preview — single source for the preview palette. */
export const BreakdownPreviewConstants = {
    icon: {
        chart: { size: 20, color: Const.Color.White[4] },
        section: { size: 16, color: Const.Color.White[5] },
    },
    tableTh: {
        padding: `${Const.Spacing[8]}px 0`,
        textAlign: 'left',
        fontWeight: 700,
        color: Const.Color.White[4],
        borderBottom: `1px solid ${Const.Color.Black[3]}`,
        fontVariant: 'small-caps',
        background: 'transparent',
    } as CSSProperties,
    tableTd: {
        padding: `${Const.Spacing[8]}px 0`,
        borderBottom: `1px solid ${Const.Color.Black[2]}`,
        color: Const.Color.White[2],
        fontWeight: 300,
        background: 'transparent',
    } as CSSProperties,
}
