import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { Main } from '@common-ux'
import { Welcome } from './Welcome'
import { Intro } from './Intro'

type HomeProps = {
    pageName: string
    path: string
}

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
