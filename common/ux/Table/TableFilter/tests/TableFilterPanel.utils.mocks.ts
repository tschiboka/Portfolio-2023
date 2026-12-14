import type { TableFilteringInput } from '../../Table.types'

export const TableFilterPanelUtilsMocks = {
    inputs: [
        { key: 'term', label: 'Term', type: 'text' },
        { key: 'active', label: 'Active', type: 'checkbox' },
        { key: 'kind', label: 'Kind', type: 'option', options: [] },
    ] as TableFilteringInput[],
    everyFilterUnset: { term: '', active: false, kind: '' },
}
