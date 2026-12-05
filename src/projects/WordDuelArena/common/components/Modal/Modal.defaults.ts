import { InvitationModal } from '../../../Home/components/InvitationModal'

/** Getters, not values: `Modal` and `InvitationModal` import each other, so reading the binding at module scope throws. */
export const ModalDefaults = {
    get invite() {
        return InvitationModal
    },
}
