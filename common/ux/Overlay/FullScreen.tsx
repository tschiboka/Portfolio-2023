import { Const } from '@common-ux/Const'
import { OverlayProps } from './Overlay.types'
import './Overlay.styles.css'

/**
 * The whole viewport, taken over by whatever it is given.
 *
 * @param props - what it covers the screen with.
 * @example
 * <FullScreen ariaLabel="Preview"><ZoomedImage /></FullScreen>
 */
export const FullScreen = ({ ariaLabel, className, style, children }: OverlayProps) => (
    <div
        aria-label={ariaLabel}
        className={className ?? 'Overlay'}
        style={{ zIndex: Const.ZIndex.panel, ...style }}
    >
        {children}
    </div>
)
