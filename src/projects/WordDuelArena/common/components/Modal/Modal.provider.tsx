import { useState } from 'react'
import { Modal } from './Modal'
import { ModalContext } from './Modal.context'
import type { ReactNode } from 'react'
import type { ModalContextType, ModalState } from './Modal.types'

/**
 * Holds which modal is open, and renders it above the game.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, with the open modal beside the tree.
 */
export const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [modal, setModal] = useState<ModalState>({ name: null })

    const setOpen: ModalContextType['setOpen'] = (name, props) => setModal({ name, props })
    const setClose = () => setModal({ name: null })

    return (
        <ModalContext.Provider value={{ isOpen: !!modal.name, setOpen, setClose }}>
            {children}
            <Modal modal={modal} onClose={setClose} />
        </ModalContext.Provider>
    )
}
