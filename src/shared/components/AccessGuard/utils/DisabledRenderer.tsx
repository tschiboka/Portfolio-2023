import { ReactNode } from 'react'
import './Renderers.styles.css'

type DisabledRendererProps = {
    children: ReactNode
    reason?: string
}

/**
 * Renders its children inert, with the reason carried as a tooltip.
 *
 * @param props - the children to hold, and the reason shown on hover.
 * @example
 * <DisabledRenderer reason="Requires an account">Buy</DisabledRenderer>
 */
export const DisabledRenderer = ({ children, reason }: DisabledRendererProps) => (
    <div aria-disabled="true" title={reason} className="access-guard-disabled">
        {children}
    </div>
)
