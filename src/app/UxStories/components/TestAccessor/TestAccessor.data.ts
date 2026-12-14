import { createElement } from 'react'
import { CodeText } from '@common-ux'
import type { TableColumns } from '@common-ux'
import type { NameSpaceRow, NamespaceGuideRow } from './TestAccessor.types'

const renderCodeCell = (value: string) => createElement(CodeText, null, value)

export const TestAccessorData = {
    nameSpace: [
        { header: 'Name', accessor: 'name', cell: renderCodeCell },
        { header: 'Purpose', accessor: 'purpose' },
        { header: 'Sync/Async', accessor: 'sync' },
        { header: 'Type', accessor: 'type' },
    ] satisfies TableColumns<NameSpaceRow>,
    namespaceGuide: [
        { header: "If you're...", accessor: 'situation' },
        { header: 'Use', accessor: 'use', cell: renderCodeCell },
    ] satisfies TableColumns<NamespaceGuideRow>,
}
