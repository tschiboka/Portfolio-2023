import { StackBase } from './StackBase'
import type { StackProps } from '../Stack.types'

/**
 * A stack that runs across, its children side by side.
 *
 * @param props - what it holds, and how the children align and space.
 * @example
 * <Stack.Horizontal gap={8}><Pill label="Draft" /></Stack.Horizontal>
 */
export const Horizontal = (props: StackProps) => <StackBase {...props} direction="row" />
