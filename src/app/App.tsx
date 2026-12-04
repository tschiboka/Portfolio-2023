/* eslint-disable standards/no-misnamed-primary-file, standards/no-ad-hoc-file-suffix -- the composition root sits beside the area it composes */
import { RouterProvider } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { AppProvider, Session, Version } from '@shared-context'
import type { createHashRouter } from 'react-router-dom'

const client = new QueryClient()

type AppProps = {
    router: ReturnType<typeof createHashRouter>
}

export const App = ({ router }: AppProps) => (
    <QueryClientProvider client={client}>
        <Session.Provider>
            <AppProvider>
                <Version.Provider>
                    <RouterProvider router={router} />
                </Version.Provider>
            </AppProvider>
        </Session.Provider>
    </QueryClientProvider>
)
