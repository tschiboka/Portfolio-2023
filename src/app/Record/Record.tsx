/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Main, Heading } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'

type RecordProps = {
    path: string
}

/**
 * The record book: the stored records, and the ways to add to or change them.
 *
 * @param props - the page's path, which the screen shell takes.
 * @example
 * <Record path="/record" />
 */
export const Record = ({ path }: RecordProps) => (
    <Screen
        title="tschiboka | View Records"
        path={path}
        loginRequired
        variant="app"
        pageName="View Records"
    >
        <Main>
            <Heading as="h1">View Records</Heading>
        </Main>
    </Screen>
)
