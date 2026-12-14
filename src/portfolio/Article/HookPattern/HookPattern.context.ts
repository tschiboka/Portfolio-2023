import { ContextBuilder, Functions } from '@common-utils'
import type { ThemeContextType } from './HookPattern.types'

/**
 * The theme the article's examples share, and the way to change it.
 *
 * @default the light theme, with a no-op setter
 */
export const HookPatternContext = ContextBuilder.CreateContext<ThemeContextType>('HookPattern', {
    theme: 'dark',
    setTheme: Functions.noop,
})
