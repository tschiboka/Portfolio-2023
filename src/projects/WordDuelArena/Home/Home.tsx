/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { HomeOptions } from './components'

/**
 * The Word Duel Arena landing screen: what the game is, and the ways into it.
 *
 * @example
 * <Home />
 */
export const Home = () => (
    <>
        <h1>Word Duel Arena</h1>
        <p>
            Welcome to the Word Duel Arena! Challenge your friends to a battle of words and see who
            comes out on top.
        </p>
        <p>Choose your words wisely and may the best wordsmith win!</p>
        <HomeOptions />
    </>
)
