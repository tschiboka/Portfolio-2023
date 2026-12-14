/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import './Character.styles.scss'

type CharacterProps = {
    char: string
    className?: string
}

/**
 * One character of the text, a space drawn as a non-breaking one so it keeps its width.
 *
 * @param props - the character, and the classes that colour it.
 * @example
 * <Character char="a" className="correct" />
 */
export const Character = ({ char, className }: CharacterProps) => {
    const nonBreakingSpace = '\u00A0'
    const displayChar = char === ' ' ? nonBreakingSpace : char

    return <span className={`Character ${className || ''}`}>{displayChar}</span>
}
