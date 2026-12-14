import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { Main } from '@common-ux'
import { Welcome } from './Welcome'
import { Intro } from './Intro'

type HomeProps = {
    pageName: string
    path: string
}

/**
 * The portfolio's landing screen: the welcome, and the introduction beneath it.
 *
 * @param props - the page's name and path, which the screen shell takes.
 * @example
 * <Home pageName="Home" path="/" />
 */
export const Home = ({ pageName, path }: HomeProps) => (
    <Screen
        title="tschiboka | Home"
        path={path}
        variant="portfolio"
        pageName={pageName}
        sideMenu={<PageSideMenu />}
    >
        <Welcome />
        <Main>
            <Intro />
        </Main>
    </Screen>
)
