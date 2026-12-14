import { Stack } from '@common-ux'
import { WebsiteStats } from '../WebsiteStats'

/**
 * The dashboard an admin lands on.
 *
 * @example
 * <AdminHome />
 */
export const AdminHome = () => (
    <Stack.Vertical gap="12">
        <WebsiteStats />
    </Stack.Vertical>
)
