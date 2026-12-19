import { useEffect, useReducer, useRef } from 'react'
import { TypistContext } from './Typist.context'
import { TypistDefaults } from './Typist.defaults'
import { TypistQueries } from './Typist.queries'
import { EditorReducer } from './Editor'
import type {
    PostTypistRoundResponse,
    TypistProviderProps,
    TypistContextValues,
} from './Typist.types'

/**
 * Holds the editor's state, and posts a round whenever one starts from idle or ends; the editor and the
 * heads-up display read it through `TypistContext`.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, with the round's posting state beside it.
 */
export const TypistProvider = ({ children }: TypistProviderProps) => {
    const [editorState, dispatch] = useReducer(EditorReducer, TypistDefaults.initialState)
    const prevStatusRef = useRef(editorState.status)
    const { mutate: postRound, isPending } = TypistQueries.usePost()

    useEffect(() => {
        const prevStatus = prevStatusRef.current
        prevStatusRef.current = editorState.status

        const { lastEvent, keystrokes } = editorState
        const isFreshlyLoaded =
            editorState.status === 'idle' && lastEvent === 'none' && !editorState.text
        const justEnded =
            editorState.status === 'idle' && lastEvent === 'ended' && prevStatus !== 'idle'

        if (isFreshlyLoaded || justEnded)
            postRound(
                { keystrokes },
                {
                    onSuccess: (data: PostTypistRoundResponse) =>
                        dispatch({
                            type: 'RESET',
                            text: data.text,
                            stats: data.stats,
                        }),
                },
            )
    }, [editorState, postRound])

    const contextValue: TypistContextValues = {
        editorState,
        dispatch,
        isLoading: isPending,
    }
    return <TypistContext.Provider value={contextValue}>{children}</TypistContext.Provider>
}
