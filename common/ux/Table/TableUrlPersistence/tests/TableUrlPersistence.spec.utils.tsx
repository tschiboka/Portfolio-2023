import { useEffect } from 'react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { renderHook } from '@testing-library/react'
import { TableUrlPersistenceMocks } from './TableUrlPersistence.mocks'
import { TableUrlPersistenceHooks } from '../TableUrlPersistence.hooks'
import type { ReactNode } from 'react'
import type { Filters, SetupOptions } from './TableUrlPersistence.spec.types'
import type { TableState } from '../../Table.hooks.types'

const { filterDefs, defaultSort, defaultPaging } = TableUrlPersistenceMocks

/** Captures the router's current search string from inside the router context. */
const useSearchProbeResult = (): string => useLocation().search

/** Renders the hook inside a MemoryRouter, exposing the live search string for assertions. */
const buildSetup = (options: SetupOptions = {}) => {
    const { initialEntries = ['/'], config, sort = defaultSort, paging = defaultPaging } = options
    // Only default the filter defs when the key is absent — an explicit `undefined`
    // (no filter definitions) must pass through untouched.
    const filters = 'filters' in options ? options.filters : filterDefs
    const search = { current: '' }
    const Probe = () => {
        const value = useSearchProbeResult()
        useEffect(() => void (search.current = value))
        return null
    }

    const wrapWithRouter = ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={initialEntries}>
            <Probe />
            {children}
        </MemoryRouter>
    )

    const { result } = renderHook(
        () =>
            TableUrlPersistenceHooks.useUrlState<Filters>({
                filters,
                defaultSort: sort,
                defaultPaging: paging,
                config,
            }),
        { wrapper: wrapWithRouter },
    )
    return { result, search }
}

/** Builds a table state, overriding whatever a case needs. */
const makeState = (overrides: Partial<TableState<Filters>> = {}): TableState<Filters> => ({
    filters: { search: 'ada', min: 5, active: true },
    sorting: { column: 'name', direction: 'desc' },
    pagination: { pageNumber: 3, pageSize: 25 },
    ...overrides,
})

export const TableUrlPersistenceTestUtils = { buildSetup, makeState }
