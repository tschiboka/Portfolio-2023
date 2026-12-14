/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Heading } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'

type StatsProps = {
    path: string
}

/**
 * The stats screen.
 *
 * @param props - the page's path, which the screen shell takes.
 * @example
 * <Stats path="/stats" />
 */
export const Stats = ({ path }: StatsProps) => (
    <Screen title="tschiboka | Stats" path={path} loginRequired variant="app" pageName="Stats">
        <Heading as="h1">Stats</Heading>
    </Screen>
)
