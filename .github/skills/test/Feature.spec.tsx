// @ts-nocheck — skill example, outside the tsconfig include.

import { TestMocks } from '@common-mocks'
import { FeatureMocks, FeatureMockHandlers } from './Feature.mocks'
import { FeatureTestUtils } from './Feature.spec.utils'
import { FeatureHarness } from './Feature.harness'

describe('Feature', () => {
    describe('Layout', () => {
        it('should render the heading', () => {
            const Feature = FeatureHarness.Render()
            Feature.Expect.text.heading(FeatureTestUtils.labels.heading)
        })

        it('should render the items from the response', () => {
            const Feature = FeatureHarness.Render()
            expect(Feature.Get.items().Get.rows()).toHaveLength(TestMocks.prop2)
        })
    })

    describe('Saving', () => {
        it('should save the item', async () => {
            const Feature = FeatureHarness.Render()
            await Feature.Flow.saveItem()
            Feature.Expect.absent.error()
        })

        it('should report the server message when the save is rejected', async () => {
            const Feature = FeatureHarness.Render({ handlers: FeatureMockHandlers.PostRejected })
            await Feature.Flow.saveItem()
            await Feature.Wait.error()
            Feature.Expect.text.error(FeatureMocks.rejectedMessage)
        })

        it.each([
            ['empty input', ''],
            ['missing input', TestMocks.prop3],
        ])('should not save when %s', async (_case, value) => {
            const Feature = FeatureHarness.Render()
            await Feature.Do.fill('input', value as string)
            await Feature.Do.click('save')
            Feature.Expect.disabled.save()
        })
    })
})
