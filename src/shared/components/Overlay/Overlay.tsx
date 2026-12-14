/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { AppHooks } from '@shared-context'
import { FullScreen } from '@common-ux/Overlay/FullScreen'
import './Overlay.scss'

/**
 * The full-screen layer the app fills when an overlay opens — an image, or a menu.
 *
 * @example
 * <Overlay />
 */
export const Overlay = () => {
    const { overlayVisible, overlayContent } = AppHooks.useContext()
    if (overlayVisible) return <FullScreen>{overlayContent}</FullScreen>
}
