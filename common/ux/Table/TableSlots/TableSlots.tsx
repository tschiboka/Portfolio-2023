/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { type ReactNode } from 'react'
import { TableSlotsUtils } from './TableSlots.utils'

/**
 * The parts a table lets its caller place: a header, an info line, a legend, the filters, the
 * download control and the empty state. A part nobody declares draws nothing.
 *
 * @example
 * <Table.Slots.Header><Heading>Visits</Heading></Table.Slots.Header>
 */
export const TableSlots = {
    Header: TableSlotsUtils.createSlot('Table.Header', ({ children }: { children?: ReactNode }) => (
        <>{children}</>
    )),
    Info: TableSlotsUtils.createSlot('Table.Info', (_props: { text: string }) => null),
    Legend: TableSlotsUtils.createSlot('Table.Legend', ({ children }: { children?: ReactNode }) => (
        <>{children}</>
    )),
    Filters: TableSlotsUtils.createSlot('Table.Filters', () => null),
    Download: TableSlotsUtils.createSlot('Table.Download', () => null),
    Empty: TableSlotsUtils.createSlot('Table.Empty', ({ children }: { children?: ReactNode }) => (
        <>{children}</>
    )),
}
