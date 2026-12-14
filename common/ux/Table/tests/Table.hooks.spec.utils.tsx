import { useEffect } from 'react'
import { MemoryRouter, useLocation, useSearchParams } from 'react-router-dom'
import { renderHook } from '@testing-library/react'
import { Arrays } from '@common-utils'
import { TableHooksMocks } from './Table.hooks.mocks'
import { TableHooks } from '../Table.hooks'
import type { ReactNode } from 'react'
import type { Filters, UrlState } from './Table.hooks.spec.types'

const { useTableController } = TableHooks
const { filterDefs } = TableHooksMocks

/** Renders the controller without a router (URL persistence disabled). */
const buildSetup = (overrides?: Partial<Parameters<typeof useTableController<Filters>>[0]>) => {
    const toParams = vi.fn()
    const { result } = renderHook(() => useTableController<Filters>({ ...overrides, toParams }))
    return { result, toParams }
}

/** Custom hook: exposes a `setUrl` to simulate external URL changes from inside the router. */
const useRouterProbe = (onSearch: (search: string) => void) => {
    const location = useLocation()
    const [, setSearchParams] = useSearchParams()
    onSearch(location.search)
    const setUrl = (search: string) =>
        setSearchParams(new URLSearchParams(search), { replace: true })
    return { setUrl }
}

/** Renders one or more controllers inside a single MemoryRouter, capturing the live URL and a
 * `setUrl` handle to simulate external navigation (back/forward, manual URL edits). */
const mountWithUrl = (initialSearch = '', count: 1 | 2 = 1) => {
    const state: UrlState = { search: initialSearch, setUrl: () => undefined }

    const wrapWithRouter = ({ children }: { children: ReactNode }) => {
        const Probe = () => {
            const { setUrl } = useRouterProbe((search) => (state.search = search))
            useEffect(() => void (state.setUrl = setUrl))
            return null
        }
        return (
            <MemoryRouter initialEntries={[`/?${initialSearch}`]}>
                <Probe />
                {children}
            </MemoryRouter>
        )
    }

    const controllers = Arrays.generate(count, (index) => {
        const namespace = count === 2 ? `table${index}` : undefined
        const { result } = renderHook(
            () =>
                useTableController<Filters>({
                    filters: filterDefs,
                    urlPersistence: namespace ? { namespace } : {},
                    toParams: vi.fn(),
                }),
            { wrapper: wrapWithRouter },
        )
        return result
    })

    return { controllers, state }
}

export const TableHooksTestUtils = { buildSetup, mountWithUrl }
