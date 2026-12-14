/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { WordConstants, WordUtils } from '@projects/WordDuelArena/common'
import { PreviewColumn } from './components'
import type { LevelWord } from '@projects/WordDuelArena/common'
import './LevelPreview.styles.css'

type LevelPreviewProps = {
    selectedWords: LevelWord[]
}

/**
 * How the chosen words will sit on the board, split down the middle before anything is saved.
 *
 * @param props - the words the level currently holds.
 * @example
 * <LevelPreview selectedWords={selectedWords} />
 */
export const LevelPreview = ({ selectedWords }: LevelPreviewProps) => {
    const words = WordUtils.getWordGroups(selectedWords).reverse()
    const MAX_WORDS_PER_COLUMN = WordConstants.maxWordsPerLevel / 2
    const column1 = words.flat().filter((_, index) => index < MAX_WORDS_PER_COLUMN) || []
    const column2 = words.flat().filter((_, index) => index >= MAX_WORDS_PER_COLUMN) || []

    return (
        <div className="level-preview">
            <PreviewColumn words={column1} />
            <PreviewColumn words={column2} />
        </div>
    )
}
