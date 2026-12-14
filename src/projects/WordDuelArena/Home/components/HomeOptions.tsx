/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { Functions } from '@common-utils'
import { ModalHooks, Options } from '../../common/components'

/**
 * The ways into a duel: invite a friend, and the options still to come.
 *
 * @example
 * <HomeOptions />
 */
export const HomeOptions = () => {
    const { setOpen } = ModalHooks.useContext()

    return (
        <Options>
            <Options.Button label="Invite a Friend" onClick={() => setOpen('invite')} />
            <Options.Button label="Find a Match" disabled={true} onClick={Functions.noop} />
            <Options.Button label="Instructions" disabled={true} onClick={Functions.noop} />
            <Options.Button label="Settings" disabled={true} onClick={Functions.noop} />
        </Options>
    )
}
