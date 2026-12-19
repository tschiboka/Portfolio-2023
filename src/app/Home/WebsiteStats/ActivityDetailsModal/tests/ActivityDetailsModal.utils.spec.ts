import { ActivityDetailsModalUtils } from '../ActivityDetailsModal.utils'
import { BreakdownTableMocks } from '../../BreakdownTable/tests/BreakdownTable.mocks'

const { errorDetails, errorRow, likeRow, messageDetails, messageRow, visitRow } =
    BreakdownTableMocks
const { getErrorDetails, getMessageDetails, hasDetails } = ActivityDetailsModalUtils

describe('ActivityDetailsModalUtils', () => {
    describe('getMessageDetails', () => {
        it('should read the payload a message row carries', () =>
            expect(getMessageDetails(messageRow.build())).toEqual(messageDetails))

        it('should hand back the very payload the row carries', () =>
            expect(getMessageDetails(messageRow.build())).toBe(messageDetails))

        it('should read nothing from a row of another type', () =>
            expect(getMessageDetails(visitRow.build())).toBeUndefined())

        it('should read nothing from a like row', () =>
            expect(getMessageDetails(likeRow.build())).toBeUndefined())

        it('should read nothing from a row that carries no payload', () =>
            expect(
                getMessageDetails(messageRow.modify({ details: undefined }).build()),
            ).toBeUndefined())
    })

    describe('getErrorDetails', () => {
        it('should read the payload an error row carries', () =>
            expect(getErrorDetails(errorRow.build())).toEqual(errorDetails))

        it('should hand back the very payload the row carries', () =>
            expect(getErrorDetails(errorRow.build())).toBe(errorDetails))

        it('should read nothing from a row of another type', () =>
            expect(getErrorDetails(messageRow.build())).toBeUndefined())

        it('should read nothing from a visit row', () =>
            expect(getErrorDetails(visitRow.build())).toBeUndefined())
    })

    describe('hasDetails', () => {
        it('should tell a message row carries details', () =>
            expect(hasDetails('message')).toBe(true))

        it('should tell an error row carries details', () => expect(hasDetails('error')).toBe(true))

        it('should tell a visit carries none', () => expect(hasDetails('visit')).toBe(false))

        it('should tell a like carries none', () => expect(hasDetails('like')).toBe(false))
    })
})
