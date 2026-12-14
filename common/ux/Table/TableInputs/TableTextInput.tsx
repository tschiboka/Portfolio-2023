import './TableInput.styles.css'

type TableTextInputProps = {
    id: string
    label: string
    value: string
    placeholder?: string
    required?: boolean
    onChange: (value: string) => void
}

/**
 * A text field drawn as a table input.
 *
 * @param props - the field it belongs to, and the text it holds.
 * @example
 * <TableTextInput id="name" label="Name" value={value} onChange={pick} />
 */
export const TableTextInput = ({
    id,
    label,
    value,
    placeholder,
    required,
    onChange,
}: TableTextInputProps) => (
    <div className="table-filter-field">
        <label htmlFor={id}>{label}</label>
        <input
            id={id}
            type="text"
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    </div>
)
