import './TableInput.styles.css'

type TableDateInputProps = {
    id: string
    label: string
    value: string
    required?: boolean
    min?: string
    max?: string
    onChange: (value: string) => void
}

/**
 * A date field drawn as a table input, bounded where the column asks it to be.
 *
 * @param props - the field it belongs to, and the date it holds.
 * @example
 * <TableDateInput id="from" label="From" value={value} onChange={pick} />
 */
export const TableDateInput = ({
    id,
    label,
    value,
    required,
    min,
    max,
    onChange,
}: TableDateInputProps) => (
    <div className="table-filter-field">
        <label htmlFor={id}>{label}</label>
        <input
            id={id}
            type="date"
            required={required}
            min={min}
            max={max}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    </div>
)
