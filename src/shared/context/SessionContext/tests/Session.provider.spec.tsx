import { act, waitFor } from '@testing-library/react'
import { SessionMocks } from '@common-mocks'
import { SessionMockHandlers } from './Session.mockHandlers'
import { SessionTestUtils } from './Session.spec.utils'
import { SessionQueries } from '../Session.queries'
import { SessionStorage } from '../Session.storage'

const { renderSession, setStoredSession, clearStoredSession, setHandlers } = SessionTestUtils
const { Session: SessionHandlers, Defaults } = SessionMockHandlers

describe('SessionProvider', () => {
    beforeEach(() => setHandlers(...Defaults))
    afterEach(() => {
        clearStoredSession()
        vi.restoreAllMocks()
    })

    it('should adopt the session the rehydrate call answers', async () => {
        setStoredSession()
        const session = SessionMocks.build()

        const { result } = renderSession()

        await waitFor(() => expect(result.current.isAuthenticated).toBe(true))
        expect(result.current.session?.token).toBe(session.token)
        expect(result.current.session?.user?.userName).toBe(session.user?.userName)
        expect(result.current.session?.settings?.sessionHeartbeatInMs).toBe(
            session.settings?.sessionHeartbeatInMs,
        )
    })

    it('should ask nothing while no token is stored', () => {
        const useGet = vi.spyOn(SessionQueries, 'useGet')

        const { result } = renderSession()

        expect(useGet).toHaveBeenLastCalledWith(undefined, undefined)
        expect(result.current.isAuthLoading).toBe(false)
        expect(result.current.session).toBeUndefined()
    })

    it('should hold the session back while the answer is in flight', async () => {
        setStoredSession()
        setHandlers(SessionHandlers.GetHeld)

        const { result } = renderSession()

        expect(result.current.isAuthLoading).toBe(true)

        SessionHandlers.GetHeld.release()

        await waitFor(() => expect(result.current.isAuthLoading).toBe(false))
    })

    it('should re-ask on the heartbeat the settings name', async () => {
        setStoredSession()
        const useGet = vi.spyOn(SessionQueries, 'useGet')

        const { result } = renderSession()

        await waitFor(() => expect(result.current.isAuthenticated).toBe(true))
        expect(useGet).toHaveBeenLastCalledWith(
            SessionMocks.build().token,
            SessionMocks.build().settings?.sessionHeartbeatInMs,
        )
    })

    it('should drop the session and record that it ended', () => {
        setStoredSession()

        const { result } = renderSession()

        act(() => result.current.endSession())

        expect(result.current.session).toBeUndefined()
        expect(result.current.hasEnded).toBe(true)
        expect(SessionStorage.getInstance().get()).toBeNull()
    })

    it('should clear the ended state when a session is set again', () => {
        const { result } = renderSession()

        act(() => result.current.endSession())
        act(() => result.current.setSession(SessionMocks.build()))

        expect(result.current.hasEnded).toBe(false)
        expect(result.current.session).toMatchObject(SessionMocks.build())
    })
})
