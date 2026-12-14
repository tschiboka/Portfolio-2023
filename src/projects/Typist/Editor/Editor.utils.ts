/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { isDefined } from '@common-utils'
import { EditorSelectors } from './Editor.selectors'
import type { Optional } from '@common-utils'
import type { EditorWord, CharStatus } from './Character'
import type { EditorHandlerArgs } from './Editor.types'
import type { TypistEditorState, Keystroke } from '../Typist.types'

/**
 * Writes one character's status, clearing the pending mark and moving it to the character that follows.
 *
 * @param words - the words as they stand.
 * @param charIndex - the character whose status changes.
 * @param status - the status to write.
 * @param nextPendingIndex - the character that becomes pending, where one follows.
 * @returns the words with those characters changed.
 */
const updateCharStatus = (
    words: EditorWord[],
    charIndex: number,
    status: CharStatus,
    nextPendingIndex?: number,
): EditorWord[] =>
    words.map((word) => ({
        ...word,
        chars: word.chars.map((ch) => {
            if (ch.index === charIndex) return { ...ch, status }
            if (isDefined(nextPendingIndex) && ch.index === nextPendingIndex)
                return { ...ch, status: 'pending' as const }
            if (ch.status === 'pending') return { ...ch, status: undefined }
            return ch
        }),
    }))

/**
 * The status the character under the cursor already carries.
 *
 * @param state - the editor as it stands.
 * @returns that character's status, where it has one.
 */
const getCurrentCharStatus = (state: TypistEditorState): Optional<CharStatus> =>
    state.words.flatMap((w) => w.chars).find((ch) => ch.index === state.cursorPosition)?.status

/**
 * The editor after one key: a correct one advances the cursor, a wrong one marks the character and holds it.
 *
 * @param state - the editor as it stands.
 * @param key - the key that was pressed.
 * @returns the editor after the keystroke, with it recorded.
 */
const handleKeystroke = (state: TypistEditorState, key: string): TypistEditorState => {
    const expected = state.text[state.cursorPosition]
    const correct = key === expected
    const isLastChar = state.cursorPosition === state.text.length - 1
    const isStarting = state.status === 'idle'

    const keystroke: Keystroke = {
        charIndex: state.cursorPosition,
        expected,
        actual: key,
        correct,
        timestamp: Math.round(performance.now()),
    }

    if (correct) {
        const currentStatus = getCurrentCharStatus(state)
        const newPos = state.cursorPosition + 1
        return {
            ...state,
            status: isLastChar ? 'idle' : 'playing',
            lastEvent: isLastChar ? 'ended' : isStarting ? 'started' : 'resumed',
            cursorPosition: newPos,
            words: updateCharStatus(
                state.words,
                state.cursorPosition,
                currentStatus === 'incorrect' ? 'incorrect' : 'correct',
                newPos,
            ),
            keystrokes: [...state.keystrokes, keystroke],
        }
    }

    return {
        ...state,
        status: 'playing',
        lastEvent: isStarting ? 'started' : 'error',
        words: updateCharStatus(state.words, state.cursorPosition, 'incorrect'),
        keystrokes: [...state.keystrokes, keystroke],
    }
}

/**
 * The keydown listener: Enter ends the round, Escape pauses it, and every other key is a keystroke while
 * the editor is live.
 *
 * @param editorState - the editor the listener reads.
 * @param dispatch - the dispatch it sends through.
 * @returns the listener to add to the window.
 */
const create =
    ({ editorState, dispatch }: EditorHandlerArgs) =>
    (event: KeyboardEvent) => {
        event.preventDefault()

        if (EditorSelectors.isControlKey(event)) {
            if (event.key === 'Enter' && editorState.status === 'playing') dispatch({ type: 'END' })

            if (event.key === 'Escape') dispatch({ type: 'PAUSE' })

            return
        }

        if (editorState.status === 'idle' || editorState.status === 'playing')
            dispatch({ type: 'KEYSTROKE', key: event.key })
    }

export const EditorUtils = { updateCharStatus, getCurrentCharStatus, handleKeystroke, create }
