import { SessionOverlayConfig, SessionOverlayModes } from './SessionOverlay.types'
import { SessionWebSocketHooks } from '../SessionWebSocket.hooks'
import type { Nullable, VoidFunction } from '@common-utils'

type UseConfigProps = {
    mode: SessionOverlayModes
    message: Nullable<string>
    enterFullScreen: VoidFunction
}

/**
 * The overlay the session's state calls for: its title, its kind, and the buttons that reach the socket.
 *
 * @param mode - which overlay is showing.
 * @param message - the error or result text, where the mode carries one.
 * @param enterFullScreen - the full-screen request its buttons make.
 * @returns the config the overlay renders from.
 */
const useConfig = ({ mode, message, enterFullScreen }: UseConfigProps) => {
    const { connect } = SessionWebSocketHooks.useContext()

    const config: SessionOverlayConfig = (() => {
        switch (mode) {
            case 'error':
                return {
                    title: 'Server Error',
                    description: message || 'An error occurred.',
                    type: 'error',
                }
            case 'landscape':
                return {
                    title: 'Landscape Mode Detected',
                    description:
                        'Please rotate your device to portrait mode for the best experience.',
                    type: 'warning',
                }
            case 'no-fullscreen':
                return {
                    title: 'Fullscreen Mode Recommended',
                    description: 'Please enter fullscreen mode for the best experience.',
                    type: 'info',
                    actions: [
                        {
                            label: 'Enter Fullscreen',
                            onClick: enterFullScreen,
                        },
                    ],
                }
            case 'connect':
                return {
                    title: 'Not Connected Yet',
                    description: 'Press start',
                    type: 'info',
                    actions: [
                        {
                            label: 'Start',
                            onClick: () => {
                                connect()
                                enterFullScreen()
                            },
                        },
                    ],
                }
            case 'load-session':
                return {
                    title: 'Loading Session',
                    description: 'Please wait while the session loads.',
                    type: 'info',
                }
            case 'wait-opponent':
                return {
                    title: 'Waiting for Opponent',
                    description: 'Waiting for your opponent to connect to the session.',
                    type: 'info',
                }
            case 'ended':
                return {
                    title: 'Game Over',
                    description: message || 'The game has ended.',
                    type: 'info',
                    actions: [
                        {
                            label: 'Play Again',
                            onClick: () => {
                                connect()
                                enterFullScreen()
                            },
                        },
                        {
                            label: 'Back to Lobby',
                            onClick: () => {
                                connect()
                                enterFullScreen()
                            },
                        },
                    ],
                }
            case 'none':
            default:
                return {}
        }
    })()

    return { ...config }
}

export const SessionOverlayHooks = {
    useConfig,
}
