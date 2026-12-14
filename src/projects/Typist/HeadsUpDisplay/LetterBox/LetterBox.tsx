/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import type { ProficiencyLevel } from './LetterBox.types'
import './LetterBox.styles.scss'

/**
 * One key, tinted by how badly it has been mistyped.
 *
 * @param props - the key's character, and its proficiency where it has one.
 * @example
 * <LetterBox letter="a" proficiency="extreme" />
 */
export const LetterBox = ({
    letter,
    proficiency,
}: {
    letter: string
    proficiency?: ProficiencyLevel
}) => (
    <div className={`LetterBox${proficiency ? ` proficiency-${proficiency}` : ''}`}>
        <span>{letter}</span>
    </div>
)
