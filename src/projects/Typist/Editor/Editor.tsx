/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useEffect } from 'react'
import { isTruthy } from '@common-utils'
import { LoadingIndicator } from '@common-ux'
import { Character } from './Character'
import { EditorHandlers } from './Editor.handlers'
import { TypistContext } from '../Typist.context'
import './Editor.styles.scss'

/**
 * The text being typed, with the character under the cursor marked and every mistake left coloured.
 *
 * @example
 * <Editor />
 */
export const Editor = () => {
    const { editorState, dispatch, isLoading } = TypistContext.Use()
    const { words } = editorState

    useEffect(() => {
        const handler = EditorHandlers.create({ editorState, dispatch })
        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [editorState, dispatch])

    const showOverlay = isLoading || editorState.status === 'paused'

    return (
        <div className="Editor">
            <div className="Editor__content">
                {showOverlay && (
                    <div className="Editor__overlay">
                        <LoadingIndicator show={isTruthy(isLoading)} color="aqua" />
                        {editorState.status === 'paused' && (
                            <span>Paused — press Esc to resume</span>
                        )}
                    </div>
                )}
                {words.map((word, wordIndex) => (
                    <span className="Editor__word" key={wordIndex}>
                        {word.chars.map((ch) => {
                            const isActive = ch.index === editorState.cursorPosition
                            const classes = [
                                isActive ? 'active' : '',
                                ch.status && ch.status !== 'pending' ? ch.status : '',
                            ]
                                .filter(isTruthy)
                                .join(' ')
                            return <Character key={ch.index} className={classes} char={ch.char} />
                        })}
                    </span>
                ))}
            </div>
        </div>
    )
}
