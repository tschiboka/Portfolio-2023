/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { useState } from 'react'
import { BsSun, BsMoonStars } from 'react-icons/bs'
import { Toggle } from '@common-ux'

/**
 * The toggle bound to local state, so the story can show one flipping on interaction.
 *
 * @example
 * <ControlledToggle />
 */
export const ControlledToggle = () => {
    const [active, setActive] = useState(false)
    return (
        <Toggle handleClick={() => setActive(!active)} active={active}>
            {active ? <BsSun className="theme-icon" /> : <BsMoonStars className="theme-icon" />}
        </Toggle>
    )
}
