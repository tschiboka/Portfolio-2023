import { screen } from '@testing-library/react'
import { BreakdownTableHarness } from './BreakdownTable.harness'
import { BreakdownTableMocks } from './BreakdownTable.mocks'
import { BreakdownTableTestUtils } from './BreakdownTable.spec.utils'

const { errorDetails, errorFeed, messageDetails, visitFeed } = BreakdownTableMocks
const { getFeedHandlers, handlers } = BreakdownTableTestUtils

describe('BreakdownTable', () => {
    describe('Rows', () => {
        it('should render the row with its type pill under the feed title', async () => {
            const { Expect, Wait } = BreakdownTableHarness.Render({ handlers })

            await Wait.summaryPill()

            Expect.text.table('Activity Feed (1)')
            Expect.text.summaryPill('message (1)')
        })

        it('should not print the payload the row carries in any cell', async () => {
            const { Wait } = BreakdownTableHarness.Render({ handlers })

            await Wait.summaryPill()

            expect(screen.queryByText(messageDetails.email)).not.toBeInTheDocument()
            expect(screen.queryByText(messageDetails.message)).not.toBeInTheDocument()
        })
    })

    describe('Details', () => {
        it('should open the details the row carries', async () => {
            const { Do, Expect, Wait } = BreakdownTableHarness.Render({ handlers })

            await Wait.rowActions()
            await Do.openDetails()
            await Wait.detailsDialog()

            Expect.text.detailsDialog(messageDetails.message)
        })

        it('should open the error dialogue with the payload the row carries', async () => {
            const { Do, Expect, Wait } = BreakdownTableHarness.Render({
                handlers: getFeedHandlers(errorFeed),
            })

            await Wait.rowActions()
            await Do.openDetails()
            await Wait.errorDetailsDialog()

            Expect.text.errorDetailsDialog(errorDetails.stack)
        })

        it('should disable the row actions on a row that carries no payload', async () => {
            const { Expect, Wait } = BreakdownTableHarness.Render({
                handlers: getFeedHandlers(visitFeed),
            })

            await Wait.rowActions()

            Expect.disabled.rowActions()
        })
    })
})
