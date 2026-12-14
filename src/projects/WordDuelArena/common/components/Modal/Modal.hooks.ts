import { ModalContext } from './Modal.context'

/**
 * The modal context's one entry point, so a reader never reaches for the context itself.
 */
export const ModalHooks = {
    useContext: ModalContext.Use,
}
