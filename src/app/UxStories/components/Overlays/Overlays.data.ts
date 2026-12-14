import type { PopupMode, PopupSize } from '@common-ux'

export const OverlaysData = {
    modes: ['primary', 'warning', 'danger', 'info'] as PopupMode[],
    sizes: ['sm', 'md', 'lg'] as PopupSize[],
    aligns: ['start', 'center', 'end'] as const,
}
