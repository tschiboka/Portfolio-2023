/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { LetterPosition } from '../LetterWheel.types'

type LetterLinesProps = {
    touchedIds: number[]
    positions: LetterPosition[]
}

/**
 * The line that joins the letters a drag has touched.
 *
 * @param props - the letter positions, and the ids the drag has touched.
 * @example
 * <LetterLines positions={positions} touchedIds={touched} />
 */
export const LetterLines = ({ positions, touchedIds }: LetterLinesProps) => {
    if (touchedIds.length < 2) return null

    return (
        <svg className="letter-lines">
            {touchedIds.slice(1).map((id, i) => {
                const prevId = touchedIds[i]
                const start = positions[prevId]
                const end = positions[id]
                if (!start || !end) return null
                return <line key={i} x1={start.cx} y1={start.cy} x2={end.cx} y2={end.cy} />
            })}
        </svg>
    )
}
