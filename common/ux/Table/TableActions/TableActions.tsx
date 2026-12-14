/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { ReactNode, useRef, useState } from 'react'
import { hasLength } from '@common-utils'
import { Overlay } from '../../Overlay'
import type { Dictionary } from '@common-utils'
import type { CellMeta, TableAction } from '../Table.types'
import type { ActionMenuItem } from '../../Overlay'
import './TableActions.styles.css'

type TableActionsProps<TData extends Dictionary<ReactNode>, TContext> = {
    actions: TableAction<TData, TContext>[]
    meta: CellMeta<TData, TContext>
    disabled?: boolean
}

/**
 * The controls a row offers, drawn inside its last cell.
 *
 * @template TData - the type each row holds.
 * @template TContext - what a cell is given besides the row.
 * @param props - the actions it may run, and the row they act on.
 * @example
 * <TableActions actions={actions} meta={meta} />
 */
export const TableActions = <TData extends Dictionary<ReactNode>, TContext>({
    actions,
    meta,
    disabled = false,
}: TableActionsProps<TData, TContext>) => {
    const [isOpen, setIsOpen] = useState(false)
    const btnRef = useRef<HTMLButtonElement>(null)

    const visibleActions = actions.filter((action) => action.filter?.(meta) ?? true)
    const noActions = !hasLength(visibleActions)
    const isDisabled = disabled || noActions

    const menuItems: ActionMenuItem[] = visibleActions.map((action) => ({
        id: action.id,
        label: action.label,
        icon: action.icon,
        variant: action.variant,
        disabled: action.isDisabled?.(meta) ?? false,
        onClick: () => {
            if (action.href) window.location.href = action.href(meta)
            else action.onClick?.(meta)
        },
    }))

    return (
        <td className="action-col">
            <div className="action-wrapper">
                <button
                    ref={btnRef}
                    className={`action-btn${isDisabled ? ' disabled' : ''}`}
                    type="button"
                    aria-label="Row actions"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    disabled={isDisabled}
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    &#x22EE;
                </button>
                {isOpen && (
                    <Overlay.ActionMenu
                        anchorRef={btnRef}
                        items={menuItems}
                        align="end"
                        ariaLabel="Row actions menu"
                        onClose={() => setIsOpen(false)}
                    />
                )}
            </div>
        </td>
    )
}
