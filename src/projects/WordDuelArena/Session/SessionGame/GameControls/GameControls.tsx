/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { FaBook, FaShuffle } from 'react-icons/fa6'
import { Arrays } from '@common-utils'
import { LetterWheel } from '../LetterWheel'

type GameControlsProps = {
    inputLetters: string
    setInputLetters: (letters: string) => void
    setExtraWordsOpen: (open: boolean) => void
}

/**
 * The row under the board: the extra-words button, the letter wheel, and the shuffle.
 *
 * @param props - the tray's letters and the setters these controls answer to.
 * @example
 * <GameControls inputLetters={letters} setInputLetters={setLetters} setExtraWordsOpen={setOpen} />
 */
export const GameControls = ({
    inputLetters,
    setInputLetters,
    setExtraWordsOpen,
}: GameControlsProps) => {
    const handleShuffle = () => {
        const shuffled = Arrays.shuffleArray(inputLetters.split('')).join('')
        setInputLetters(shuffled)
    }

    return (
        <div className="game-controls">
            <button onClick={() => setExtraWordsOpen(true)}>
                <FaBook />
            </button>
            <LetterWheel inputLetters={inputLetters} />
            <button onClick={handleShuffle}>
                <FaShuffle />
            </button>
        </div>
    )
}
