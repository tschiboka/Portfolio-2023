/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import type { SplitRatio } from './Split.types'

/** The columns each ratio name stands for. */
const RatioMap: Record<SplitRatio, string> = {
    '1/1': '1fr 1fr',
    '1/2': '1fr 2fr',
    '2/1': '2fr 1fr',
    '1/3': '1fr 3fr',
    '3/1': '3fr 1fr',
    '1/4': '1fr 4fr',
    '4/1': '4fr 1fr',
}

/**
 * The class a split's ratio is laid out with.
 *
 * @param ratio - the ratio the caller asked for.
 * @returns its class, and an equal split where none was asked for.
 */
const selectRatio = (ratio?: SplitRatio) => (ratio ? RatioMap[ratio] : RatioMap['1/1'])

export const SplitSelectors = {
    selectRatio,
}
