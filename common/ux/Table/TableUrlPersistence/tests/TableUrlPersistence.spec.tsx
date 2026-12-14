import { describe, it, expect } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { TableUrlPersistenceMocks } from './TableUrlPersistence.mocks'
import { TableUrlPersistenceTestUtils } from './TableUrlPersistence.spec.utils'
import { TableUrlPersistenceHooks } from '../TableUrlPersistence.hooks'
import type { Filters } from './TableUrlPersistence.spec.types'

const { defaultPaging, defaultSort, filterDefs, makeFilterState, buildNextState } =
    TableUrlPersistenceMocks
const { buildSetup } = TableUrlPersistenceTestUtils

describe('useTableUrlPersistence', () => {
    describe('enabled', () => {
        it('should be off inside a router when config is omitted (opt-in)', () => {
            const { result } = buildSetup({ config: undefined })
            expect(result.current.enabled).toBe(false)
        })

        it('should be on inside a router when config is declared (even empty)', () => {
            const { result } = buildSetup({ config: {} })
            expect(result.current.enabled).toBe(true)
        })

        it('should be true inside a router when config.enabled is true', () => {
            const { result } = buildSetup({ config: { enabled: true } })
            expect(result.current.enabled).toBe(true)
        })

        it('should be false when config.enabled is false', () => {
            const { result } = buildSetup({ config: { enabled: false } })
            expect(result.current.enabled).toBe(false)
        })
    })

    describe('outside a router', () =>
        it('should be disabled, exposes null state, and persist is a no-op', () => {
            const { result } = renderHook(() =>
                TableUrlPersistenceHooks.useUrlState<Filters>({
                    filters: filterDefs,
                    defaultSort,
                    defaultPaging,
                }),
            )
            expect(result.current.enabled).toBe(false)
            expect(result.current.state).toBeNull()
            expect(() =>
                act(() =>
                    result.current.persist({
                        filters: makeFilterState(),
                        sorting: defaultSort,
                        pagination: defaultPaging,
                    }),
                ),
            ).not.toThrow()
        }))

    describe('hydration (state from URL)', () => {
        it('should read filters, sort, and paging from the URL', () => {
            const url =
                '/?search=ada&min=5&active=true&sortBy=name&dir=desc&pageNumber=3&pageSize=25'
            const { result } = buildSetup({ initialEntries: [url], config: {} })
            expect(result.current.state).toEqual({
                filters: { search: 'ada', min: 5, active: true },
                sorting: { column: 'name', direction: 'desc' },
                pagination: { pageNumber: 3, pageSize: 25 },
            })
        })

        it('should fall back to defaults for missing sort and paging params', () => {
            const { result } = buildSetup({ initialEntries: ['/'], config: {} })
            expect(result.current.state).toEqual({
                filters: makeFilterState(),
                sorting: defaultSort,
                pagination: defaultPaging,
            })
        })

        it('should fall back to default paging for non-numeric page/pageSize', () => {
            const { result } = buildSetup({
                initialEntries: ['/?pageNumber=abc&pageSize=xyz'],
                config: {},
            })
            expect(result.current.state?.pagination).toEqual(defaultPaging)
        })

        it('should decode filters through the per-type codec', () => {
            const { result } = buildSetup({ initialEntries: ['/?active=true'], config: {} })
            expect(result.current.state?.filters.active).toBe(true)
        })

        it('should omit empty/missing filters', () => {
            const { result } = buildSetup({ initialEntries: ['/?search='] })
            expect(result.current.state?.filters.search).toBeUndefined()
        })

        it('should read namespaced params when a namespace is configured', () => {
            const url =
                '/?ns.search=ada&ns.pageNumber=2&ns.sortBy=created&ns.dir=asc&ns.pageSize=50'
            const { result } = buildSetup({ initialEntries: [url], config: { namespace: 'ns' } })
            expect(result.current.state).toEqual({
                filters: { search: 'ada', min: undefined, active: false },
                sorting: { column: 'created', direction: 'asc' },
                pagination: { pageNumber: 2, pageSize: 50 },
            })
        })

        it('should return empty filters when no filter definitions are given', () => {
            const { result } = buildSetup({
                filters: undefined,
                initialEntries: ['/?sortBy=name&pageNumber=4'],
                config: {},
            })
            expect(result.current.state?.filters).toEqual({})
            expect(result.current.state?.sorting.column).toBe('name')
            expect(result.current.state?.pagination.pageNumber).toBe(4)
        })
    })

    describe('persist', () => {
        it('should write filters, sort, and paging to the URL', () => {
            const { result, search } = buildSetup({})
            act(() =>
                result.current.persist(
                    buildNextState({
                        filters: makeFilterState('ada', 5, true),
                        sorting: { column: 'name', direction: 'desc' },
                        pagination: { pageNumber: 3, pageSize: 25 },
                    }),
                ),
            )
            expect(search.current).toContain('search=ada')
            expect(search.current).toContain('min=5')
            expect(search.current).toContain('active=true')
            expect(search.current).toContain('sortBy=name')
            expect(search.current).toContain('dir=desc')
            expect(search.current).toContain('pageNumber=3')
            expect(search.current).toContain('pageSize=25')
        })

        it('should omit empty filter values and sortBy when there is no column', () => {
            const { result, search } = buildSetup({})
            act(() =>
                result.current.persist(
                    buildNextState({
                        filters: makeFilterState(),
                        sorting: { column: '', direction: 'asc' },
                    }),
                ),
            )
            expect(search.current).not.toContain('search=')
            expect(search.current).not.toContain('min=')
            expect(search.current).not.toContain('active=')
            expect(search.current).not.toContain('sortBy=')
        })

        it('should remove previously-set keys when a value resets to empty', () => {
            const { result, search } = buildSetup({ initialEntries: ['/?search=ada&min=5'] })
            act(() =>
                result.current.persist(
                    buildNextState({
                        filters: makeFilterState('', undefined, false),
                    }),
                ),
            )
            expect(search.current).not.toContain('search=')
            expect(search.current).not.toContain('min=')
        })

        it('should remove sortBy when sorting column resets to empty', () => {
            const { result, search } = buildSetup({ initialEntries: ['/?sortBy=name'] })
            act(() =>
                result.current.persist(
                    buildNextState({
                        sorting: { column: '', direction: 'asc' },
                    }),
                ),
            )
            expect(search.current).not.toContain('sortBy=')
        })

        it('should merge unrelated existing params instead of dropping them', () => {
            const { result, search } = buildSetup({ initialEntries: ['/?tab=recent'] })
            act(() =>
                result.current.persist(
                    buildNextState({
                        filters: makeFilterState('ada', undefined, false),
                        pagination: { pageNumber: 2, pageSize: 10 },
                    }),
                ),
            )
            expect(search.current).toContain('tab=recent')
            expect(search.current).toContain('search=ada')
            expect(search.current).toContain('pageNumber=2')
        })

        it('should apply a namespace to written keys and omits defaults', () => {
            const { result, search } = buildSetup({ config: { namespace: 'ns' } })
            act(() =>
                result.current.persist(
                    buildNextState({
                        filters: makeFilterState('ada', undefined, false),
                    }),
                ),
            )
            expect(search.current).toContain('ns.search=ada')
            // Defaults are omitted (only non-default values are persisted).
            expect(search.current).not.toContain('ns.sortBy=')
            expect(search.current).not.toContain('ns.dir=')
            expect(search.current).not.toContain('ns.pageNumber=')
            expect(search.current).not.toContain('ns.pageSize=')
        })

        it('should omit values equal to the defaults and keeps only differences', () => {
            const { result, search } = buildSetup({
                config: {},
                sort: defaultSort,
                paging: defaultPaging,
            })
            // Everything at default → clean URL (no sort/paging params).
            act(() => result.current.persist(buildNextState({})))
            expect(search.current).not.toContain('sortBy=')
            expect(search.current).not.toContain('dir=')
            expect(search.current).not.toContain('pageNumber=')
            expect(search.current).not.toContain('pageSize=')

            // Only the differing values are written.
            act(() =>
                result.current.persist(
                    buildNextState({
                        sorting: { column: 'name', direction: 'asc' },
                        pagination: { pageNumber: 3, pageSize: 10 },
                    }),
                ),
            )
            expect(search.current).toContain('sortBy=name')
            expect(search.current).not.toContain('dir=')
            expect(search.current).toContain('pageNumber=3')
            expect(search.current).not.toContain('pageSize=')
        })

        it('should replace the current entry when replace is the default', () => {
            const { result, search } = buildSetup({})
            act(() =>
                result.current.persist(
                    buildNextState({
                        filters: makeFilterState('one', undefined, false),
                    }),
                ),
            )
            act(() =>
                result.current.persist(
                    buildNextState({
                        filters: makeFilterState('two', undefined, false),
                    }),
                ),
            )
            expect(search.current).toContain('search=two')
            expect(search.current).not.toContain('search=one')
        })
    })
})
