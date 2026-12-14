/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { Arrays, TableConstants } from '@common-utils'
import './TableSkeleton.styles.css'

type TableSkeletonProps = {
    cols: number
    rows?: number
    rowHeight?: number
}

/**
 * The placeholder rows a table shows while its data is still arriving.
 *
 * @param props - how many columns and rows stand in, and how tall each is.
 * @example
 * <TableSkeleton cols={4} rows={5} />
 */
export const TableSkeleton = ({
    cols,
    rows = TableConstants.skeletonRows,
    rowHeight,
}: TableSkeletonProps) => (
    <>
        {Arrays.generate(rows, (i) => i).map((_, rowIdx) => (
            <tr
                key={rowIdx}
                className="table-skeleton-row"
                aria-hidden="true"
                style={rowHeight ? { height: rowHeight } : undefined}
            >
                {Arrays.generate(cols, (i) => i).map((_, colIdx) => (
                    <td key={colIdx} className="table-skeleton-cell">
                        <div className="table-skeleton-bar" />
                    </td>
                ))}
            </tr>
        ))}
    </>
)
