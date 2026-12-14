/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import type { LevelWord } from '@projects/WordDuelArena/common'

type PreviewColumnProps = {
    words: LevelWord[]
}

/**
 * One column of the preview, its words stacked as the board will stack them.
 *
 * @param props - the words this column holds.
 * @example
 * <PreviewColumn words={column1} />
 */
export const PreviewColumn = ({ words }: PreviewColumnProps) => (
    <div className="column">
        {words.flat().map((word) => (
            <div className="word" key={word.word}>
                {word.word.split('').map((char, index) => (
                    <div className="letter" key={index}>
                        {char}
                    </div>
                ))}
            </div>
        ))}
    </div>
)
