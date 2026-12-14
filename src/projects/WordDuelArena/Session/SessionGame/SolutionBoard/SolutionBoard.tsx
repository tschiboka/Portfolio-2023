/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useEffect, useMemo, useRef, useState } from 'react'
import { isEmpty } from '@common-utils'
import { SolutionBoardConstants } from './SolutionBoard.constants'
import { SolutionBoardColumn } from './components'
import { SolutionBoardUtils } from './SolutionBoard.utils'
import { SessionHooks } from '../../Session.hooks'
import './SolutionBoard.styles.css'

/**
 * The level's target words, masked until solved, in two columns sized to fit the board.
 *
 * @example
 * <SolutionBoard />
 */
export const SolutionBoard = () => {
    const { level } = SessionHooks.useContext().sessionState || {}
    const words = level ? level.targetWords : []
    const boardRef = useRef<HTMLDivElement>(null)
    const [containerWidth, setContainerWidth] = useState(0)
    const [containerHeight, setContainerHeight] = useState(0)

    useEffect(() => {
        if (!boardRef.current) return

        const updateSize = () => {
            if (boardRef.current) {
                setContainerWidth(boardRef.current.offsetWidth)
                setContainerHeight(boardRef.current.offsetHeight)
            }
        }

        updateSize()
        window.addEventListener('resize', updateSize)
        return () => window.removeEventListener('resize', updateSize)
    }, [])

    const flatWords = words.flat()
    const maxWordsPerColumn = SolutionBoardConstants.maxWordsPerColumn
    // eslint-disable-next-line react-hooks/exhaustive-deps -- columns is derived from words on every render; the container sizes are the real inputs
    const columns = {
        column1: flatWords.filter((_, index) => index < maxWordsPerColumn),
        column2: flatWords.filter((_, index) => index >= maxWordsPerColumn),
    }

    const columnConfig = useMemo(
        () => SolutionBoardUtils.getColumnConfig({ columns, containerWidth, containerHeight }),
        [columns, containerWidth, containerHeight],
    )

    if (isEmpty(words)) return <div className="solution-board empty"></div>

    return (
        <div className="solution-board" ref={boardRef}>
            <SolutionBoardColumn
                playableWords={columns.column1}
                width={columnConfig.col1.width}
                letterSize={columnConfig.col1.letterSize}
            />
            <SolutionBoardColumn
                playableWords={columns.column2}
                width={columnConfig.col2.width}
                letterSize={columnConfig.col2.letterSize}
            />
        </div>
    )
}
