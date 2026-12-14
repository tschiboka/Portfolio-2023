import { ReactNode } from 'react'
import './Renderers.styles.css'

type TooltipRendererProps = {
    children: ReactNode
    text: string
}

/**
 * Renders its children with the guard's text as a tooltip.
 *
 * @param props - the children, and the text shown on hover.
 * @example
 * <TooltipRenderer text="Sign in first">Save</TooltipRenderer>
 */
export const TooltipRenderer = ({ children, text }: TooltipRendererProps) => (
    <div aria-disabled="true" title={text} className="access-guard-tooltip">
        <div className="access-guard-tooltip__content">{children}</div>
    </div>
)
