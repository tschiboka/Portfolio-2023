/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { LevelName } from '@projects/WordDuelArena/common'
import type { VoidFunction } from '@common-utils'

type LevelListProps = {
    levels: LevelName[]
    setLevelName: (levelName: string) => void
    setModalOpen: (open: boolean) => void
    enterFullScreen: VoidFunction
}

/**
 * The saved levels, each one opening the editor at that level.
 *
 * @param props - the levels, and the setters a click reaches.
 * @example
 * <LevelList levels={levels} setLevelName={setName} setModalOpen={setOpen} enterFullScreen={enter} />
 */
export const LevelList = ({
    levels,
    setLevelName,
    setModalOpen,
    enterFullScreen,
}: LevelListProps) => {
    const handleLevelClick = (levelName: string) => {
        setLevelName(levelName)
        setModalOpen(true)
        enterFullScreen()
    }

    return (
        <div className="level-list">
            <span>Levels: {levels.length}</span>
            {levels.map((level) => (
                <div key={level.name} onClick={() => handleLevelClick(level.name)}>
                    <span>{level.displayName}</span>
                    <span className="level-difficulty">[{level.difficulty}]</span>
                </div>
            ))}
        </div>
    )
}
