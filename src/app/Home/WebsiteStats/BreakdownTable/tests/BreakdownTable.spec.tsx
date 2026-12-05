import { BreakdownTableHarness } from './BreakdownTable.harness'
import { BreakdownTableMocks } from './BreakdownTable.mocks'
import { BreakdownTableTestUtils } from './BreakdownTable.spec.utils'

const { messageDetails } = BreakdownTableMocks
const { handlers } = BreakdownTableTestUtils

describe('BreakdownTable', () => {
    describe('Rows', () =>
        it('should render the row with its type pill under the feed title', async () => {
            const { Expect, Wait } = BreakdownTableHarness.Render({ handlers })

            await Wait.summaryPill()

            Expect.text.table('Activity Feed (1)')
            Expect.text.summaryPill('message (1)')
        }))

    describe('Details', () =>
        it('should open the details the row carries', async () => {
            const { Do, Expect, Wait } = BreakdownTableHarness.Render({ handlers })

            await Wait.rowActions()
            await Do.openDetails()
            await Wait.detailsDialog()

            Expect.text.detailsDialog(messageDetails.message)
        }))
})
