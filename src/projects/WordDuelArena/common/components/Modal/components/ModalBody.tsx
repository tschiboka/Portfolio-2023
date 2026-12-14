/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { ReactNode } from 'react'

type ModalBodyProps = {
    children: ReactNode
}

/**
 * What a modal says, below its title.
 *
 * @param props - the content the modal holds.
 * @example
 * <ModalBody>Pick a word.</ModalBody>
 */
export const ModalBody = ({ children }: ModalBodyProps) => (
    <div className="modal-body">{children}</div>
)
