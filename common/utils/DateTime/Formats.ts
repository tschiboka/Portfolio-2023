/**
 * The date and time shapes the app reads and writes, as moment tokens.
 *
 * @example
 * DateTime.Format(new Date(), Formats.DisplayDate) // '13/12/2026'
 */
export const Formats = {
    DisplayDate: 'DD/MM/YYYY',
    DisplayDateTime: 'DD/MM/YYYY HH:mm',
    DisplayTimeStamp: 'DD/MM/YYYY HH:mm:ss',
    DisplayTimeStampWithZone: 'DD/MM/YYYY HH:mm:ss Z',
    DisplayLongDate: 'ddd, DD. MMM. YYYY',
    ApiDate: 'YYYY-MM-DD',
    ApiDateTime: 'YYYY-MM-DDTHH:mm:ssZ',
} as const
