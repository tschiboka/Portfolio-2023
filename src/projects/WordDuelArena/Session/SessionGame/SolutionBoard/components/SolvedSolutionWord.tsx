/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { SessionHooks } from '../../../Session.hooks'
import type { CSSProperties } from 'react'
import type { SolvedLevelWord } from '../../../Session.types'

type SolvedSolutionWordProps = {
    playableWord: SolvedLevelWord
    letterSize?: number
}

/**
 * One solved word, its letters coloured by which player found it.
 *
 * @param props - the word, and the size its letters are drawn at.
 * @example
 * <SolvedSolutionWord playableWord={word} letterSize={18} />
 */
export const SolvedSolutionWord = ({ playableWord, letterSize }: SolvedSolutionWordProps) => {
    const { sessionState } = SessionHooks.useContext()
    const role = sessionState?.role
    const solvedByClass = role === playableWord.solvedBy ? 'solved-by-player' : 'solved-by-opponent'

    return (
        <div className="word solved">
            {playableWord.word.split('').map((char, index) => (
                <div
                    className={`letter ${solvedByClass}`}
                    key={index}
                    style={
                        {
                            width: letterSize,
                            height: letterSize,
                            '--letter-size': `${letterSize}px`,
                        } as CSSProperties
                    }
                >
                    {char}
                </div>
            ))}
        </div>
    )
}
