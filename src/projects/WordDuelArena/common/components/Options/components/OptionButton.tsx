/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import type { VoidFunction } from '@common-utils'

type OptionButtonProps = {
    label: string
    onClick: VoidFunction
    disabled?: boolean
}

/**
 * One choice in the options panel.
 *
 * @param props - the label, what it runs, and whether it is available.
 * @example
 * <OptionButton label="Find a Match" onClick={start} />
 */
export const OptionButton = ({ label, onClick, disabled }: OptionButtonProps) => (
    <button className="option-button" onClick={onClick} disabled={disabled}>
        {label}
    </button>
)
