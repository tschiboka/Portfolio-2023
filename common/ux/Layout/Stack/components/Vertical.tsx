import { StackBase } from './StackBase'
import type { StackProps } from '../Stack.types'

/**
 * A stack that runs downwards, its children one below another.
 *
 * @param props - what it holds, and how the children align and space.
 * @example
 * <Stack.Vertical gap={8}><Heading /></Stack.Vertical>
 */
export const Vertical = (props: StackProps) => <StackBase {...props} direction="column" />
