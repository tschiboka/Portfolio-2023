/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Main } from '@common-ux/Region/Main'
import { Screen } from '@shared-components/Screen/Screen'
import { Editor } from './Editor'
import { TypistProvider } from './Typist.provider'
import { HeadsUpDisplay } from './HeadsUpDisplay'
import type { ScreenProps } from '@shared-components/Screen'

/**
 * The Typist screen: the heads-up display above the editor that feeds it.
 *
 * @param props - the page's name and path, which the screen shell takes.
 * @example
 * <Typist pageName="Typist" path="/typist" />
 */
export const Typist = ({ pageName, path }: Pick<ScreenProps, 'pageName' | 'path'>) => (
    <TypistProvider>
        <Screen
            title="tschiboka | Typist"
            path={path}
            className="Typist"
            variant="portfolio"
            pageName={pageName}
        >
            <Main>
                <HeadsUpDisplay />
                <Editor />
            </Main>
        </Screen>
    </TypistProvider>
)
