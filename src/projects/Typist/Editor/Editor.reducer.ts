/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { EditorUtils } from './Editor.utils'
import { TypistUtils } from '../Typist.utils'
import type { TypistEditorState, EditorAction } from '../Typist.types'

/**
 * The editor's reducer: a keystroke, an end, a pause that resumes, and a reset that seeds the next round.
 *
 * @param state - the editor as it stands.
 * @param action - the action to apply.
 * @returns the editor after the action.
 */
export const EditorReducer = (
    state: TypistEditorState,
    action: EditorAction,
): TypistEditorState => {
    switch (action.type) {
        case 'KEYSTROKE':
            return EditorUtils.handleKeystroke(state, action.key)

        case 'END':
            return {
                ...state,
                status: 'idle',
                lastEvent: 'ended',
            }

        case 'PAUSE':
            return state.status === 'paused'
                ? { ...state, status: 'playing', lastEvent: 'resumed' }
                : state.status === 'playing'
                  ? { ...state, status: 'paused', lastEvent: 'paused' }
                  : state

        case 'RESET':
            return {
                status: 'idle',
                lastEvent: 'none',
                text: action.text,
                stats: action.stats,
                cursorPosition: 0,
                words: TypistUtils.toWords(action.text),
                keystrokes: [],
            }

        default:
            return state
    }
}
