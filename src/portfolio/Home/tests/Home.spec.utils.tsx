import { Paths } from '@common-utils'
import { PageSideMenuMockHandlers } from '@shared-components/PageSideMenu/tests'
import { Test } from '@shared-components/Screen/tests'
import { Home } from '../Home'

export const HomeTestUtils = {
    render: () =>
        Test.Screen.Do.render({
            path: Paths.Client.Portfolio.Home,
            children: <Home pageName="home" path={Paths.Client.Portfolio.Home} />,
            handlers: [...PageSideMenuMockHandlers.Defaults, PageSideMenuMockHandlers.Likes.Post],
        }),
}
