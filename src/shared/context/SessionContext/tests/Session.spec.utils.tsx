import { renderHook } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Server } from '@common-ux/Test'
import { SessionMocks } from '@common-mocks'
import { Session, SessionStorage } from '..'
import type { ReactNode } from 'react'
import type { Buildable } from '@common-ux/Test/Server'

const createQueryClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } })

/** Renders the provider the app mounts, and reads back what it publishes. */
const renderSession = () => {
    const queryClient = createQueryClient()
    const Providers = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            <Session.Provider>{children}</Session.Provider>
        </QueryClientProvider>
    )

    return renderHook(() => Session.useContext(), { wrapper: Providers })
}

/** Stores the session a signed-in reader's browser would already hold. */
const setStoredSession = () => SessionStorage.getInstance().set(SessionMocks.build())

/** Registers the handlers a case answers from. */
const setHandlers = (...handlers: Buildable[]) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks -- msw's Server.use is not a hook
    Server.use(...handlers.map((handler) => handler.build()))

/** Forgets the stored session, so a case never inherits the one before it. */
const clearStoredSession = () => SessionStorage.getInstance().drop()

export const SessionTestUtils = { renderSession, setStoredSession, setHandlers, clearStoredSession }
