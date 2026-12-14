/* eslint-disable standards/no-misnamed-primary-file, standards/no-ad-hoc-file-suffix -- the composition root sits beside the area it composes */
import { RouterProvider } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { AppProvider, Notifications, Session, Version } from '@shared-context'
import { AppUtils } from './App.utils'
import type { createHashRouter } from 'react-router-dom'

type AppProps = {
    router: ReturnType<typeof createHashRouter>
}

/**
 * The app shell: the query client and the router, with their providers around them.
 *
 * @param props - the router the shell mounts.
 * @example
 * <App router={router} />
 */
export const App = ({ router }: AppProps) => (
    <QueryClientProvider client={AppUtils.client}>
        <Session.Provider>
            <AppProvider>
                <Version.Provider>
                    <Notifications.Provider>
                        <RouterProvider router={router} />
                    </Notifications.Provider>
                </Version.Provider>
            </AppProvider>
        </Session.Provider>
    </QueryClientProvider>
)
