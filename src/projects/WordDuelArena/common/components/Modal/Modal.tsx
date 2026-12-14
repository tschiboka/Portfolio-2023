/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { MouseEvent } from 'react'
import { ModalDefaults } from './Modal.defaults'
import { ModalActions, ModalBody, ModalHeader } from './components'
import type { ModalProps } from './Modal.types'
import './Modal.styles.css'

/**
 * The modal frame: the backdrop that closes it, and the component the game asked for.
 *
 * @param props - which modal to show, and what to run when it closes.
 * @example
 * <Modal modal={{ name: 'rules' }} onClose={close} />
 */
export const Modal = Object.assign(
    ({ modal, onClose }: ModalProps) => {
        if (!modal.name) return null
        const ModalComponent = ModalDefaults[modal.name]

        return (
            <div className="modal-backdrop" onClick={onClose}>
                <div onClick={(e: MouseEvent) => e.stopPropagation()}>
                    <ModalComponent {...modal.props} />
                </div>
            </div>
        )
    },
    { Header: ModalHeader, Body: ModalBody, Actions: ModalActions },
)
