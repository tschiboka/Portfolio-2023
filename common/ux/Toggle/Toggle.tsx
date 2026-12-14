import type { ToggleProps } from './Toggle.types'
import './Toggle.css'

/**
 * A switch the reader flicks: its own pressed state, and whatever mark it carries.
 *
 * @param props - the mark, the state, and what a press runs.
 * @example
 * <Toggle active={on} handleClick={toggle}>Dark mode</Toggle>
 */
export const Toggle = ({ children, handleClick, active, activeColor }: ToggleProps) => (
    <div
        className={`Toggle${active ? ' Toggle--active' : ''}`}
        style={active && activeColor ? { backgroundColor: activeColor } : undefined}
        onClick={handleClick}
        role="switch"
        aria-checked={active}
        tabIndex={0}
        onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleClick()
            }
        }}
    >
        {children && <span className="Toggle__icon">{children}</span>}
        <span className="Toggle__thumb"></span>
    </div>
)
