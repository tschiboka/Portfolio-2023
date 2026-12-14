/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { ModalHooks } from '../Modal.hooks'

type ModalHeaderProps = {
    title: string
}

/**
 * A modal's title bar, with the button that closes it.
 *
 * @param props - the title to show.
 * @example
 * <ModalHeader title="Rules" />
 */
export const ModalHeader = ({ title }: ModalHeaderProps) => {
    const { setClose } = ModalHooks.useContext()
    return (
        <div className="modal-header">
            <h2>{title}</h2>
            <button className="close-btn" aria-label="Close" onClick={setClose}>
                ✕
            </button>
        </div>
    )
}
