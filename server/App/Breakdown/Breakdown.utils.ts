/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import type { BreakdownBulkOperation, BreakdownCountRow, BreakdownCounts } from './Breakdown.types'

export const BreakdownUtils = {
    /**
     * Merges the visit and like aggregation rows into one per-(date,path) counts map, keyed by
     * `"date|path"`. Pure — no side effects.
     *
     * @param visitAggregation - the per-(date,path) visit counts.
     * @param likeAggregation - the per-(date,path) like counts.
     * @returns one entry per path and day, holding both counts.
     */
    MergeBreakdownCounts: (
        visitAggregation: BreakdownCountRow<'visits'>[],
        likeAggregation: BreakdownCountRow<'likes'>[],
    ): ReadonlyMap<string, BreakdownCounts> => {
        const counts = new Map<string, BreakdownCounts>()
        visitAggregation.forEach(({ _id, visits }) =>
            counts.set(`${_id.date}|${_id.path}`, { visits, likes: 0 }),
        )
        likeAggregation.forEach(({ _id, likes }) => {
            const key = `${_id.date}|${_id.path}`
            const existing = counts.get(key)
            counts.set(key, existing ? { ...existing, likes } : { visits: 0, likes })
        })
        return counts
    },
    /**
     * Builds the MongoDB bulk `updateOne`/upsert operations from per-(date,path) counts. Pure — the
     * returned operations are ready to pass to `DailyBreakdown.bulkWrite`.
     *
     * @param counts - the merged per-(date,path) counts.
     * @returns one upsert per path and day.
     */
    BuildBreakdownOperations: (
        counts: ReadonlyMap<string, BreakdownCounts>,
    ): BreakdownBulkOperation[] =>
        Array.from(counts.entries()).map(([key, { visits, likes }]) => {
            const [date, path] = key.split('|')
            return {
                updateOne: {
                    filter: { date, path },
                    update: { $set: { visits, likes } },
                    upsert: true,
                },
            }
        }),
}
