import { BreakdownTableMocks } from './BreakdownTable.mocks'
import { BreakdownTableTestUtils } from './BreakdownTable.spec.utils'

const { errorDetails, errorRow, likeRow, messageDetails, messageRow, visitRow } =
    BreakdownTableMocks
const { createDetailsAction, getCellMeta } = BreakdownTableTestUtils

describe('BreakdownTableActions', () => {
    describe('The details action', () => {
        it('should be offered under the Details label', () => {
            const { action } = createDetailsAction()
            expect(action.id).toBe('details')
            expect(action.label).toBe('Details')
        })

        it('should be offered on a message row', () => {
            const { action } = createDetailsAction()
            expect(action.filter!(getCellMeta(messageRow.build()))).toBe(true)
        })

        it('should be offered on an error row', () => {
            const { action } = createDetailsAction()
            expect(action.filter!(getCellMeta(errorRow.build()))).toBe(true)
        })

        it('should be hidden on a visit row', () => {
            const { action } = createDetailsAction()
            expect(action.filter!(getCellMeta(visitRow.build()))).toBe(false)
        })

        it('should be hidden on a like row', () => {
            const { action } = createDetailsAction()
            expect(action.filter!(getCellMeta(likeRow.build()))).toBe(false)
        })
    })

    describe('Opening the details', () => {
        it('should hand the caller the whole message row, payload included', () => {
            const { action, setDetailRow } = createDetailsAction()
            const row = messageRow.build()
            action.onClick!(getCellMeta(row))

            expect(setDetailRow).toHaveBeenCalledWith(row)
            expect(row.type === 'message' && row.details).toBe(messageDetails)
        })

        it('should hand the caller the whole error row, payload included', () => {
            const { action, setDetailRow } = createDetailsAction()
            const row = errorRow.build()
            action.onClick!(getCellMeta(row))

            expect(setDetailRow).toHaveBeenCalledWith(row)
            expect(row.type === 'error' && row.details).toBe(errorDetails)
        })
    })
})
