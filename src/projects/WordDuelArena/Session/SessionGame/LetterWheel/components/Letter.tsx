/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { LetterPosition } from '../LetterWheel.types'

type LetterProps = {
    letterPosition: LetterPosition
    touchedIds: number[]
    index: number
}

/**
 * One letter on the wheel, at its measured place, highlighted while the drag is over it.
 *
 * @param props - its position, the ids the drag has touched, and its own index.
 * @example
 * <Letter letterPosition={position} touchedIds={[0, 2]} index={0} />
 */
export const Letter = ({ letterPosition, touchedIds, index }: LetterProps) => {
    const { letter, transform } = letterPosition
    const isHighlighted = touchedIds.includes(index)

    return (
        <div
            data-letter={letter}
            data-letter-id={index}
            className={`letter ${isHighlighted ? 'highlighted' : ''}`}
            style={{ transform }}
        >
            {letter}
        </div>
    )
}
