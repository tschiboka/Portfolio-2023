import type { ReactNode } from 'react'

export type ThemeContextType = {
    theme: string
    setTheme: (theme: string) => void
}

export type HookPatternProviderProps = {
    children: ReactNode
}
