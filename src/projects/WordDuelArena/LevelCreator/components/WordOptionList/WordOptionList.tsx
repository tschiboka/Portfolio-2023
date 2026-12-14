/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { WordUtils } from '@projects/WordDuelArena/common'
import { WordOption } from './components'
import type { LevelWord } from '@projects/WordDuelArena/common'
import './WordOptionList.styles.css'

type WordOptionListProps = {
    possibleWords: LevelWord[]
    selectedWords: LevelWord[]
    setSelectedWords: (words: LevelWord[]) => void
}

/**
 * The level's candidate words, grouped by length, each one addable to or removable from the selection.
 *
 * @param props - every possible word, the chosen ones, and the setter for them.
 * @example
 * <WordOptionList possibleWords={words} selectedWords={chosen} setSelectedWords={setChosen} />
 */
export const WordOptionList = ({
    possibleWords,
    selectedWords,
    setSelectedWords,
}: WordOptionListProps) => {
    const wordGroupsByLength = WordUtils.getWordLengthGroups()
    const wordGroups = WordUtils.getWordGroups(possibleWords)
    return (
        <div className="word-option-list">
            {wordGroups.map((words, index) => (
                <ul key={wordGroupsByLength[index]}>
                    <p>{wordGroupsByLength[index]} Letter Words</p>
                    {words
                        .sort((a, b) => a.word.localeCompare(b.word))
                        .map((word) => (
                            <WordOption
                                key={word.word}
                                word={word}
                                hasWord={selectedWords.some((sw) => sw.word === word.word)}
                                selectedWords={selectedWords}
                                setSelectedWords={setSelectedWords}
                            />
                        ))}
                </ul>
            ))}
        </div>
    )
}
