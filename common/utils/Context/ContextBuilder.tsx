import { createContext, useContext } from 'react'
import type { FC, ReactNode } from 'react'
import type { Optional } from '../Generics'

/**
 * Builds a context and the hook that reads it, so the guard against a missing provider is
 * written once instead of in every consumer.
 *
 * @example
 * const Theme = ContextBuilder.CreateContext('Theme', { mode: 'light' })
 */
export class ContextBuilder {
    static CreateContext<T>(key: string, initialContext: T) {
        const Context = createContext<Optional<T>>(undefined)
        const Use = () => {
            const ctx = useContext(Context)
            if (!ctx) throw new Error(`${key} context must be used within its Provider`)

            return ctx
        }

        const Provider: FC<{ children: ReactNode; value?: T }> = ({ children, value }) => (
            <Context.Provider value={value ?? initialContext}>{children}</Context.Provider>
        )

        return { Context, Provider, Use }
    }
}
