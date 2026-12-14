/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { ModalProvider } from './common/components/Modal'
import { Home } from './Home'
import './WordDuelArena.styles.css'

/**
 * The word duel game's root: the modal provider, and the home screen inside it.
 *
 * @example
 * <WordDuelArena />
 */
export const WordDuelArena = () => (
    <div className="word-duel-arena">
        <div className="app">
            <ModalProvider>
                <Home />
            </ModalProvider>
        </div>
    </div>
)
