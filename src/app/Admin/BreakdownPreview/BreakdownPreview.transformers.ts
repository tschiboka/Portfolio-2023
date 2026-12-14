/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import type { BreakdownRow, SectionData } from './BreakdownPreview.types'

/**
 * Zips today's paths with their all-time totals into one row per path.
 *
 * @param props - the section's today and total path counts.
 * @example
 * toRows({ today: [{ path: '/', count: 2 }], total: [{ path: '/', count: 7 }] })
 * // [{ path: '/', today: 2, total: 7 }]
 */
const toRows = ({ today, total }: SectionData): BreakdownRow[] =>
    today.map(({ path, count }) => ({
        path,
        today: count,
        total: total.find((candidate) => candidate.path === path)?.count ?? 0,
    }))

export const BreakdownPreviewTransformers = { toRows }
