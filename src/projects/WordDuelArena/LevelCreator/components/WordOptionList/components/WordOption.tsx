/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { WordConstants } from '@projects/WordDuelArena/common'
import type { LevelWord } from '@projects/WordDuelArena/common'

type WordOptionProps = {
    word: LevelWord
    hasWord: boolean
    selectedWords: LevelWord[]
    setSelectedWords: (words: LevelWord[]) => void
}

/**
 * One candidate word, with the buttons that add it to or drop it from the level.
 *
 * @param props - the word, whether it is already chosen, and the shared selection.
 * @example
 * <WordOption word={word} hasWord={false} selectedWords={[]} setSelectedWords={setWords} />
 */
export const WordOption = ({ word, hasWord, selectedWords, setSelectedWords }: WordOptionProps) => {
    const addWord = () =>
        setSelectedWords(
            [...selectedWords, word].sort((a, b) =>
                a.word.length !== b.word.length
                    ? a.word.length - b.word.length
                    : a.word.localeCompare(b.word),
            ),
        )

    const removeWord = () => setSelectedWords(selectedWords.filter((w) => w.word !== word.word))

    const hasMaxWords = selectedWords.length >= WordConstants.maxWordsPerLevel
    const canAdd = !hasWord && !hasMaxWords
    const canRemove = hasWord

    const toggleWord = () => {
        if (canRemove) removeWord()
        else if (canAdd) addWord()
    }

    return (
        <li className="word-option" onClick={toggleWord}>
            <div>
                <span>
                    <span className="word">{word.word} </span>
                    <span className="frequency">[{word.frequency}]</span>
                </span>
                <div>
                    <button className="add-word" disabled={!canAdd} onClick={addWord}>
                        {'\u2713'}
                    </button>
                    <button className="remove-word" disabled={!canRemove} onClick={removeWord}>
                        {'\u00D7'}
                    </button>
                </div>
            </div>
        </li>
    )
}
