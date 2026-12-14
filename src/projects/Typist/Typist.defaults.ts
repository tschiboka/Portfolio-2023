import { TypistUtils } from './Typist.utils'
import type { TypistEditorState } from './Typist.types'

export const TypistDefaults = {
    initialState: {
        status: 'idle',
        lastEvent: 'none',
        text: '',
        stats: {
            practiceMode: 'error',
            errorCombinations: [],
            speed: { wpm: 0, cpm: 0 },
            accuracy: 0,
            score: 0,
        },
        cursorPosition: 0,
        words: TypistUtils.toWords(''),
        keystrokes: [],
    } satisfies TypistEditorState,
}
