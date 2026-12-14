import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import { FilterInput } from './FilterInput'
import { TableFilterPanelUtils } from './TableFilterPanel.utils'
import type { TableFilterPanelHandle } from './TableFilter.types'
import type { FilterValues, TableFilterPanelProps } from './TableFilterPanel.types'
import './TableFilterPanel.styles.css'

/**
 * The panel a table filters through, its controls built from the filters the table declares.
 *
 * @param props - the filters it edits, and the id the panel carries.
 * @example
 * <TableFilterPanel id="visits" filtering={filtering} />
 */
export const TableFilterPanel = forwardRef<TableFilterPanelHandle, TableFilterPanelProps>(
    ({ id, filtering }, ref) => {
        const [values, setValues] = useState<FilterValues>(() =>
            TableFilterPanelUtils.normalizeValues(filtering.inputs, filtering.values ?? {}),
        )

        // Keep the form in sync when the applied filters change externally (URL hydration,
        // back/forward), without clobbering the user's in-progress draft (only committed
        // `filtering.values` changes trigger this).
        useEffect(
            () =>
                setValues(
                    TableFilterPanelUtils.normalizeValues(filtering.inputs, filtering.values ?? {}),
                ),
            [filtering.inputs, filtering.values],
        )

        const handleChange = (key: string, value: unknown) =>
            setValues((prev) => ({ ...prev, [key]: value }))

        const handleReset = useCallback(() => {
            const defaults = TableFilterPanelUtils.buildDefaults(filtering.inputs)
            setValues(defaults)
            filtering.onFilter(defaults)
        }, [filtering])

        const handleSubmit = useCallback(() => filtering.onFilter(values), [filtering, values])

        useImperativeHandle(ref, () => ({ submit: handleSubmit, reset: handleReset }))

        return (
            <div id={id} className="table-filter-panel" role="search" aria-label="Table filters">
                <div className="table-filter-panel__inputs">
                    {filtering.inputs.map((input) => (
                        <div
                            key={input.key}
                            className={
                                input.span && input.span > 1
                                    ? `table-filter-panel__input--span-${input.span}`
                                    : undefined
                            }
                        >
                            <FilterInput
                                input={input}
                                value={values[input.key]}
                                onChange={handleChange}
                            />
                        </div>
                    ))}
                </div>
            </div>
        )
    },
)
