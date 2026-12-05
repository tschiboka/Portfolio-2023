import { Paths } from '@common-utils'
import { Test } from '@shared-components/Screen/tests'
import { HomeHarness } from './Home.harness'
import { HomeMocks } from './Home.mocks'

describe('Home', () => {
    describe('Admin half', () => {
        it('should render the stats for an admin', () => {
            const Home = HomeHarness.Render({
                session: { session: HomeMocks.adminSession.build() },
            })

            Home.Expect.visible.statsRegion()
        })

        it('should hide the stats from a guest', () => {
            const Home = HomeHarness.Render()

            Home.Expect.visible.heading()
            Home.Expect.absent.statsRegion()
        })
    })

    describe('Guest half', () => {
        it('should render the welcome when the flag is on', () => {
            const Home = HomeHarness.Render({
                session: { session: HomeMocks.xmasSession.build() },
            })

            Home.Expect.visible.welcomeHeading()
            Home.Expect.visible.xmasButton()
        })

        it('should hide the welcome when the flag is off', () => {
            const Home = HomeHarness.Render()

            Home.Expect.absent.welcomeHeading()
            Home.Expect.absent.xmasButton()
        })
    })

    describe('Xmas Corner', () =>
        it('should navigate to the xmas project', async () => {
            const Home = HomeHarness.Render({
                session: { session: HomeMocks.xmasSession.build() },
            })

            await Home.Do.click('xmasButton')

            expect(Test.Screen.Get.navigatedTo()).toBe(Paths.Client.Projects.Xmas)
        }))
})
