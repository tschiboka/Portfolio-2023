import type { CSSProperties } from 'react'
import type { Dictionary } from '@common-utils'

export const ModalStyles = {
    /** How wide each size opens, from the narrowest to the widest. */
    sizeStyle: {
        sm: { minWidth: 360, maxWidth: 480 },
        md: { minWidth: 480, maxWidth: 600 },
        lg: { minWidth: 600, maxWidth: 720 },
        xl: { minWidth: 720, maxWidth: 900 },
    } as Dictionary<CSSProperties>,
}
