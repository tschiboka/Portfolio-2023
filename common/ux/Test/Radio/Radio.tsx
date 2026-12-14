import { screen } from '@testing-library/react'
import { RadioAccessor } from './Radio.accessor'

/**
 * The radio a form shows, and the choice it takes.
 *
 * @param name - its accessible name.
 */
export const Radio = (name: string | RegExp): RadioAccessor => {
    const element = screen.getByRole('radio', { name })
    return new RadioAccessor(element, `Radio('${String(name)}')`)
}
