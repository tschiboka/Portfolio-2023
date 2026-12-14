import { useState } from 'react'
import { HookPatternContext } from './HookPattern.context'
import type { HookPatternProviderProps } from './HookPattern.types'

/**
 * Holds the theme the article's examples share; the examples below read it through `HookPatternHooks`.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, with the theme the article's examples render in.
 */
export const HookPatternProvider = ({ children }: HookPatternProviderProps) => {
    const [theme, setTheme] = useState<string>('dark')

    return (
        <HookPatternContext.Provider value={{ theme, setTheme }}>
            {children}
        </HookPatternContext.Provider>
    )
}
