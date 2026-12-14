/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Heading } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'

type ActivitiesProps = {
    path: string
}

/**
 * The activities screen.
 *
 * @param props - the page's path, which the screen shell takes.
 * @example
 * <Activities path="/activities" />
 */
export const Activities = ({ path }: ActivitiesProps) => (
    <Screen
        title="tschiboka | Activities"
        path={path}
        loginRequired
        variant="app"
        pageName="Activities"
    >
        <Heading as="h1">Activities</Heading>
    </Screen>
)
