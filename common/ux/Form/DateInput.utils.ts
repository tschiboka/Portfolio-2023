import { Regexp } from '@common-utils'
import { DateInputConstants } from './DateInput.constants'
import type { Nullable } from '@common-utils'

/**
 * How many days a month holds, February included.
 *
 * @param year - the year it falls in.
 * @param month - the month, numbered from one.
 * @returns its length in days.
 */
function getDaysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate()
}

/**
 * The weekday a month opens on.
 *
 * @param year - the year it falls in.
 * @param month - the month, numbered from one.
 * @returns the weekday index the calendar pads from.
 */
function getFirstDayOfMonth(year: number, month: number): number {
    const day = new Date(year, month, 1).getDay()
    return day === 0 ? DateInputConstants.daysPerWeek - 1 : day - 1 // Monday-based
}

/**
 * The date as the field shows it.
 *
 * @param iso - the date as the API states it.
 * @returns it in the field's own format.
 */
function formatDate(iso: string): string {
    if (!iso) return ''
    const [y, m, d] = iso.split('-')
    return `${d}/${m}/${y}`
}

/**
 * The date a typed one means.
 *
 * @param text - what the reader typed.
 * @returns the date in ISO form, or nothing where it is not a date.
 */
function parseDate(text: string): Nullable<string> {
    const { decimalRadix, digitCount, longestMonth, maxYear, minYear, monthCount, segmentEnds } =
        DateInputConstants
    const cleaned = text.replace(Regexp.Slash, '')
    if (cleaned.length !== digitCount) return null
    const d = parseInt(cleaned.slice(0, segmentEnds[0]), decimalRadix)
    const m = parseInt(cleaned.slice(segmentEnds[0], segmentEnds[1]), decimalRadix)
    const y = parseInt(cleaned.slice(segmentEnds[1], digitCount), decimalRadix)
    if (isNaN(d) || isNaN(m) || isNaN(y)) return null
    if (d < 1 || d > longestMonth || m < 1 || m > monthCount || y < minYear || y > maxYear)
        return null
    const daysInMonth = getDaysInMonth(y, m - 1)
    if (d > daysInMonth) return null
    return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

/**
 * The date those three parts make.
 *
 * @param year - the year.
 * @param month - the month, numbered from one.
 * @param day - the day of the month.
 * @returns the date in ISO form.
 */
function toISODate(year: number, month: number, day: number): string {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

/**
 * Writes the slashes in as the day and month fill up, so `1203` becomes `12/03`.
 *
 * @param digits - what has been typed, digits only.
 * @param isDeleting - whether a character is being removed, which holds the next slash back.
 * @returns the text the field shows.
 */
function formatDigits(digits: string, isDeleting: boolean): string {
    const opensSegment = (index: number) => DateInputConstants.segmentEnds.includes(index)

    const written = Array.from(digits).reduce(
        (formatted, digit, index) =>
            opensSegment(index) ? `${formatted}/${digit}` : `${formatted}${digit}`,
        '',
    )

    return !isDeleting && opensSegment(digits.length) ? `${written}/` : written
}

export const DateInputUtils = {
    formatDigits,
    getDaysInMonth,
    getFirstDayOfMonth,
    formatDate,
    parseDate,
    toISODate,
}
