import { GameConstants } from '../../config/constants'

export const PointsService = {
    calculate: (word: string, isTargetWord: boolean): number =>
        isTargetWord ? word.length * GameConstants.targetWordMultiplier : word.length,
}
