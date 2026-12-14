import { Heading, Main } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { AccessGuard } from '@shared-components/AccessGuard'
import { AdminHome, GuestHome } from './components'

type HomeProps = {
    path: string
}

/**
 * The signed-in home, which shows the admin or the guest dashboard by who is reading.
 *
 * @param props - the page's path, which the screen shell takes.
 * @example
 * <Home path="/home" />
 */
export const Home = ({ path }: HomeProps) => (
    <Screen title="tschiboka | Home" path={path} loginRequired variant="app" pageName="Home">
        <Main>
            <Heading as="h1">Home</Heading>
            <AccessGuard
                guards={[
                    {
                        when: { type: 'capability', capabilities: ['admin'] },
                        then: { mode: 'hidden' },
                    },
                ]}
            >
                <AdminHome />
            </AccessGuard>
            <AccessGuard
                guards={[
                    {
                        when: { type: 'feature', features: ['xmas2025'] },
                        then: { mode: 'hidden' },
                    },
                ]}
            >
                <GuestHome />
            </AccessGuard>
        </Main>
    </Screen>
)
