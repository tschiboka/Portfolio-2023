/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import type { BoxBackground, BoxBorderRadius } from './Box.types'

/** The flex value each background name stands for. */
const BackgroundMap: Record<BoxBackground, string> = {
    transparent: 'transparent',
    surface: 'var(--black-2)',
    raised: 'var(--black-3)',
    sunken: 'var(--black-1)',
    accent: 'var(--accent-dark-5)',
}

/** The radius each corner name stands for. */
const BorderRadiusMap: Record<BoxBorderRadius, string> = {
    none: 'var(--radius-none)',
    sm: 'var(--radius-sm)',
    md: 'var(--radius-md)',
    lg: 'var(--radius-lg)',
    full: 'var(--radius-full)',
}

/**
 * The class a background is painted with.
 *
 * @param bg - the background the caller asked for.
 * @returns its class, where one was asked for.
 */
const selectBackground = (bg?: BoxBackground) => (bg ? BackgroundMap[bg] : undefined)

/**
 * The class a corner radius is drawn with.
 *
 * @param br - the radius the caller asked for.
 * @returns its class, where one was asked for.
 */
const selectBorderRadius = (br?: BoxBorderRadius) => (br ? BorderRadiusMap[br] : undefined)

export const BoxSelectors = { selectBackground, selectBorderRadius }
