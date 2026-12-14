/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import type { ModalAction } from '../Modal.types'

type ModalActionsProps = {
    actions: ModalAction[]
}

/**
 * The buttons a modal offers, in the order it gave them.
 *
 * @param props - the actions to render.
 * @example
 * <ModalActions actions={[{ label: 'Close', onClick: close }]} />
 */
export const ModalActions = ({ actions }: ModalActionsProps) => (
    <div className="modal-actions">
        {actions.map((action, index) => (
            <button key={action.label + index} onClick={action.onClick} disabled={action.disabled}>
                {action.label}
            </button>
        ))}
    </div>
)
