import './TableInput.styles.css'

type TableSearchInputProps = {
    id: string
    label: string
    value: string
    placeholder?: string
    required?: boolean
    onChange: (value: string) => void
}

/**
 * A search field drawn as a table input.
 *
 * @param props - the field it belongs to, and the term it holds.
 * @example
 * <TableSearchInput id="term" label="Term" value={value} onChange={pick} />
 */
export const TableSearchInput = ({
    id,
    label,
    value,
    placeholder,
    required,
    onChange,
}: TableSearchInputProps) => (
    <div className="table-filter-field">
        <label htmlFor={id}>{label}</label>
        <input
            id={id}
            type="search"
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    </div>
)
