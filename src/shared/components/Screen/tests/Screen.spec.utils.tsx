import { createElement, Fragment, ReactNode } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, waitFor } from '@testing-library/react'
import { AppProvider, SessionContext, VersionContext } from '@shared-context'
import { Accessor, Server } from '@common-ux/Test'
import { isString, isNonEmpty } from '@common-utils'
import { ScreenSetupOptions } from './Screen.spec.types'
import { ScreenMocks } from './Screen.mocks'
import type { AppRoute } from '@app'
import type { Buildable } from '@common-ux/Test/Server'
import type { Optional } from '@common-utils'

const createQueryClient = () => new QueryClient({ defaultOptions: ScreenMocks.defaultQueryOptions })

const resolvePath = (path: string | AppRoute) => (isString(path) ? path : path.path)

const resolveElement = (options: ScreenSetupOptions) => {
    if (options.children) return options.children
    if (isString(options.path)) return createElement(Fragment)

    return createElement(
        Routes,
        null,
        createElement(Route, { path: options.path.path, element: options.path.element }),
    )
}

const withScreenProviders = (options: ScreenSetupOptions) => {
    const queryClient = createQueryClient()
    const path = resolvePath(options.path)
    const { route = [path], session, appContext } = options
    const sessionValue = { ...ScreenMocks.defaultSessionContext, ...session }

    const Providers = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            <SessionContext.Provider value={sessionValue}>
                <VersionContext.Provider
                    value={{
                        isStale: false,
                        build: null,
                        checkedAt: null,
                        refresh: () => undefined,
                    }}
                >
                    <AppProvider initialState={appContext}>
                        <MemoryRouter initialEntries={route}>{children}</MemoryRouter>
                    </AppProvider>
                </VersionContext.Provider>
            </SessionContext.Provider>
        </QueryClientProvider>
    )

    return Providers
}

export const ScreenTestUtils = {
    Get: {
        navigatedTo: () => ScreenMocks.navigate.mock.lastCall?.[0] as Optional<string>,
    },
    Has: {
        navigated: () => isNonEmpty(ScreenMocks.navigate.mock.calls),
    },
    Wait: {
        navigatedTo: async (path: string) =>
            await waitFor(() => {
                if (!ScreenMocks.navigate.mock.calls.some(([p]: unknown[]) => p === path)) {
                    const actual = ScreenMocks.navigate.mock.lastCall?.[0] as Optional<string>
                    throw Accessor.Errors.navigation(path, actual)
                }
            }),
    },
    Set: {
        handlers: (...handlers: Buildable[]) =>
            // eslint-disable-next-line react-hooks/rules-of-hooks
            Server.use(...handlers.map((h) => h.build())),
    },
    Do: {
        render: (options: ScreenSetupOptions) => {
            // ScreenMocks.navigate is module-level and shared by every spec that renders through
            // ScreenTestUtils; clear it so a navigation assertion cannot read a previous test's call.
            ScreenMocks.navigate.mockClear()

            if (options.handlers?.length)
                // eslint-disable-next-line react-hooks/rules-of-hooks
                Server.use(...options.handlers.map((h) => h.build()))

            options.beforeRender?.()
            const Wrapper = withScreenProviders(options)
            const ui = resolveElement(options)
            return render(ui, { wrapper: Wrapper, ...options.renderOptions })
        },
    },
}
