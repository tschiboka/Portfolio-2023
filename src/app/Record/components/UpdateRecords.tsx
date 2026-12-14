/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { Heading, Main } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'

type UpdateRecordsProps = {
    path: string
}

/**
 * The screen that changes an existing record.
 *
 * @param props - the page's path, which the screen shell takes.
 * @example
 * <UpdateRecords path="/record/update" />
 */
export const UpdateRecords = ({ path }: UpdateRecordsProps) => (
    <Screen
        title="tschiboka | Update Records"
        path={path}
        loginRequired
        variant="app"
        pageName="Update Records"
    >
        <Main>
            <Heading as="h1">Update Records</Heading>
        </Main>
    </Screen>
)
