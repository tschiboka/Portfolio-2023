import { TableDropdown } from './TableDropdown'
import type { DropdownOption } from './TableDropdown.types'
import './TableInput.styles.css'

type TableSelectInputProps = {
    id: string
    label: string
    value: string | number
    options: DropdownOption[]
    required?: boolean
    onChange: (value: DropdownOption['value']) => void
}

/**
 * A select drawn as a table input, its choices supplied as options.
 *
 * @param props - the field, the choices, and the one it shows.
 * @example
 * <TableSelectInput id="kind" label="Kind" value={value} options={options} onChange={pick} />
 */
export const TableSelectInput = ({
    id,
    label,
    value,
    options,
    required,
    onChange,
}: TableSelectInputProps) => (
    <div className="table-filter-field">
        <label htmlFor={id}>{label}</label>
        <TableDropdown
            options={[{ value: '', label: 'All' }, ...options]}
            value={value}
            onChange={onChange}
            ariaLabel={label}
        />
        {required && !value && <input type="hidden" required aria-hidden="true" value="" />}
    </div>
)
