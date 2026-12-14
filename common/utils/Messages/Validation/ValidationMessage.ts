import { Strings } from '../../Strings'
import type { BoundMode, Mode } from './ValidationMessage.types'

const buildAllowedMessage = (f: string, subject: string, mode: Mode): string =>
    mode === 'only'
        ? `${Strings.capitalise(f)} allows only ${subject}`
        : `${Strings.capitalise(f)} must contain ${subject}`

const buildBoundMessage = (f: string, n: number, unit: string, mode: BoundMode): string => {
    if (mode === 'at least') return `${Strings.capitalise(f)} must be at least ${n} ${unit}`
    if (mode === 'at most') return `${Strings.capitalise(f)} must be at most ${n} ${unit}`

    return `${Strings.capitalise(f)} must be under ${n} ${unit}`
}

/* yup reads this token at validation time and prints the length of the array under test. */
const CountToken = '${value.length}'

/**
 * Field validation wording, addressed to the caller about their input and bound to the field
 * that failed. Never a report on what the system did.
 */
export const ValidationMessage = {
    Allowed: (f: string, subject: string, mode: Mode = 'only') =>
        buildAllowedMessage(f, subject, mode),
    Bound: buildBoundMessage,
    Invalid: (f: string, subject?: string) =>
        subject
            ? `${Strings.capitalise(f)} must be ${subject}`
            : `${Strings.capitalise(f)} is not valid`,
    Matches: (f: string, other: string) =>
        `${Strings.capitalise(f)} must match ${other.toLowerCase()}`,
    Required: (f: string) => `${Strings.capitalise(f)} is required`,
    Selection: (f: string, n: number, unit: string, mode: BoundMode) =>
        `${buildBoundMessage(f, n, unit, mode)}. Currently selected: ${CountToken}`,
    Unique: (f: string) => `${Strings.capitalise(f)} must be unique`,
} as const
