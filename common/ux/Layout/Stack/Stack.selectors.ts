/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { isDefined } from '@common-utils'
import { StackAlign, StackJustify } from './Stack.types'

/** The flex value each alignment name stands for. */
const AlignMap: Record<StackAlign, string> = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch',
} as const

/** The flex value each distribution name stands for. */
const JustifyMap: Record<StackJustify, string> = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    between: 'space-between',
    around: 'space-around',
} as const

/**
 * The class a stack aligns its children by.
 *
 * @param align - the alignment the caller asked for.
 * @returns its class, where one was asked for.
 */
const selectAlign = (align?: StackAlign) => (isDefined(align) ? AlignMap[align] : undefined)

/**
 * The class a stack spaces its children with.
 *
 * @param justify - the distribution the caller asked for.
 * @returns its class, where one was asked for.
 */
const selectJustify = (justify?: StackJustify) =>
    isDefined(justify) ? JustifyMap[justify] : undefined

export const StackSelectors = { selectAlign, selectJustify }
