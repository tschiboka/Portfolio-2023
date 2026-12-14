import { ContextBuilder, Functions } from '@common-utils'
import type { ModalContextType } from './Modal.types'

/**
 * Which modal is open, if any, and the two ways to change that.
 *
 * @default closed, with no-op setters
 */
export const ModalContext = ContextBuilder.CreateContext<ModalContextType>('Modal', {
    isOpen: false,
    setOpen: Functions.noop,
    setClose: Functions.noop,
})
