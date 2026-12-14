/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { FaLock } from 'react-icons/fa'
import { AccessGuardHooks } from './AccessGuard.hooks'
import { AccessGuardProps } from './AccessGuard.types'
import { AccessGuardUtils } from './AccessGuard.utils'
import { HiddenRenderer, DisabledRenderer, SoftDisabledRenderer, TooltipRenderer } from './utils'

/**
 * Wraps its children so a guard decides what they become: shown, hidden, disabled, or explained.
 *
 * @param props - the children, and the guards that decide their fate.
 * @example
 * <AccessGuard guards={[{ when: { type: 'capability', capabilities: ['admin'] }, then: { mode: 'hidden' } }]}>
 *     <DeleteButton />
 * </AccessGuard>
 */
export const AccessGuard = ({ children, guards }: AccessGuardProps) => {
    const access = AccessGuardHooks.useAccess()
    const activeModeConfig = AccessGuardUtils.resolveGuards(guards, access)

    if (!activeModeConfig) return <>{children}</>

    switch (activeModeConfig.mode) {
        case 'hidden':
            return <HiddenRenderer />

        case 'visible':
            return <>{children}</>

        case 'disabled':
            return <DisabledRenderer reason={activeModeConfig.reason}>{children}</DisabledRenderer>

        case 'soft-disabled': {
            const {
                title,
                message,
                icon = <FaLock />,
                popupMode,
                popupSize,
                actions,
            } = activeModeConfig
            return (
                <SoftDisabledRenderer
                    title={title}
                    message={message}
                    icon={icon}
                    popupMode={popupMode}
                    popupSize={popupSize}
                    actions={actions}
                >
                    {children}
                </SoftDisabledRenderer>
            )
        }

        case 'tooltip':
            return <TooltipRenderer text={activeModeConfig.text}>{children}</TooltipRenderer>

        default:
            return <>{children}</>
    }
}
