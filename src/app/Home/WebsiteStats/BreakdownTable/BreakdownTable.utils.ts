/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { DateTime } from '@common-utils'

/**
 * The timestamp as the table shows it.
 *
 * @param iso - the timestamp the feed sent.
 * @returns it in the display format, or as it arrived where it cannot be read.
 */
const formatDate = (iso: string) => DateTime.Format.to('DisplayDateTime', iso) ?? iso

export const BreakdownTableUtils = { formatDate }
