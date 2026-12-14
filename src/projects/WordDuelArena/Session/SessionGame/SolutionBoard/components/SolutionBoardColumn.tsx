/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { SolvedSolutionWord } from './SolvedSolutionWord'
import { UnsolvedSolutionWord } from './UnsolvedSolutionWord'
import type { PlayableLevelWord } from '../../../Session.types'

type SolutionBoardColumnProps = {
    playableWords: PlayableLevelWord[]
    width: number
    letterSize: number
}

/**
 * One half of the board: the words it holds, solved or still masked.
 *
 * @param props - the words it holds, its share of the width, and the letter size they are drawn at.
 * @example
 * <SolutionBoardColumn playableWords={words} width={50} letterSize={18} />
 */
export const SolutionBoardColumn = ({
    playableWords = [],
    width,
    letterSize,
}: SolutionBoardColumnProps) => (
    <div className="column" style={{ flexBasis: `${width}%` }}>
        {playableWords.map((playableWord, index) =>
            playableWord.status === 'UNSOLVED' ? (
                <UnsolvedSolutionWord
                    key={playableWord.mask + index}
                    playableWord={playableWord}
                    letterSize={letterSize}
                />
            ) : (
                <SolvedSolutionWord
                    key={playableWord.word + index}
                    playableWord={playableWord}
                    letterSize={letterSize}
                />
            ),
        )}
    </div>
)
