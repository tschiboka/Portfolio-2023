/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { CSSProperties } from 'react'
import type { UnsolvedLevelWord } from '../../../Session.types'

type UnsolvedSolutionWordProps = {
    playableWord: UnsolvedLevelWord
    letterSize?: number
}

/**
 * One unsolved word, still masked, with the letters the hints have revealed marked.
 *
 * @param props - the word, and the size its letters are drawn at.
 * @example
 * <UnsolvedSolutionWord playableWord={word} letterSize={18} />
 */
export const UnsolvedSolutionWord = ({ playableWord, letterSize }: UnsolvedSolutionWordProps) => {
    const hintedIndices = playableWord.hintIndices

    return (
        <div className="word unsolved">
            {playableWord.mask.split('').map((char, index) => (
                <div
                    className={`letter ${hintedIndices.includes(index) ? 'hinted' : ''}`}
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
