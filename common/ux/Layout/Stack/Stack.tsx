import { Horizontal, Vertical } from './components'

/**
 * The stack a layout is built from: a row or a column, spaced and aligned as it is asked to be.
 *
 * @example
 * <Stack.Vertical gap={8}><Heading /></Stack.Vertical>
 */
export const Stack = Object.assign(Vertical, {
    Vertical,
    Horizontal,
})
