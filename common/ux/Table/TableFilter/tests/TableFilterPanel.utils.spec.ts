import { TableFilterPanelUtilsMocks } from './TableFilterPanel.utils.mocks'
import { TableFilterPanelUtils } from '../TableFilterPanel.utils'

const { buildDefaults, getDefaultValue, normalizeValues } = TableFilterPanelUtils
const { inputs, everyFilterUnset } = TableFilterPanelUtilsMocks

describe('TableFilterPanelUtils', () => {
    describe('getDefaultValue', () => {
        it('should start a checkbox at false', () =>
            expect(getDefaultValue({ key: 'a', label: 'A', type: 'checkbox' })).toBe(false))

        it('should start an option at the empty string', () =>
            expect(getDefaultValue({ key: 'a', label: 'A', type: 'option', options: [] })).toBe(''))

        it('should start a text field at the empty string', () =>
            expect(getDefaultValue({ key: 'a', label: 'A', type: 'text' })).toBe(''))
    })

    describe('buildDefaults', () =>
        it('should give one value per declared filter', () =>
            expect(buildDefaults(inputs)).toEqual(everyFilterUnset)))

    describe('normalizeValues', () => {
        it('should fill every unset value with its own default', () =>
            expect(normalizeValues(inputs, {})).toEqual(everyFilterUnset))

        it('should keep a value that was given', () =>
            expect(normalizeValues(inputs, { term: 'gym' })).toEqual({
                ...everyFilterUnset,
                term: 'gym',
            }))

        it('should ignore a value for a filter the table no longer declares', () =>
            expect(normalizeValues(inputs, { gone: 'x' })).toEqual(everyFilterUnset))
    })
})
