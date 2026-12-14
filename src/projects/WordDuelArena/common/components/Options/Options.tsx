/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { OptionButton } from './components'
import type { OptionsComponent, OptionsProps } from './Options.types'
import './Options.css'

/**
 * The panel the game's choices sit in, with its own button beside it.
 *
 * @param props - the buttons the panel holds.
 * @example
 * <Options>
 *     <Options.Button label="Find a Match" onClick={start} />
 * </Options>
 */
export const Options: OptionsComponent = Object.assign(
    ({ children }: OptionsProps) => <div className="option-panel">{children}</div>,
    { Button: OptionButton },
)
