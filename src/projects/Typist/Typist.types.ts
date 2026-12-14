import { Keystroke as SharedKeystroke, RoundResponse, TypingStats } from '@common-types'
import { EditorWord } from './Editor/Character'
import type { Dispatch, ReactNode } from 'react'

export type { RoundResponse, TypingStats }

export type TypistProviderProps = { children: ReactNode }

export type TypistStatus = 'idle' | 'playing' | 'paused'
export type TypistEvent = 'none' | 'started' | 'paused' | 'ended' | 'resumed' | 'error'

// FE extends shared Keystroke: actual is always present on the client
export type Keystroke = SharedKeystroke & { actual: string }

/** What a completed round sends back: the keystrokes the run recorded. */
export type PostRoundRequest = { keystrokes: SharedKeystroke[] }

export type TypistEditorState = {
    status: TypistStatus
    text: string
    stats?: TypingStats
    cursorPosition: number
    lastEvent: TypistEvent
    words: EditorWord[]
    keystrokes: Keystroke[]
}

export type EditorAction =
    | { type: 'KEYSTROKE'; key: string }
    | { type: 'END' }
    | { type: 'PAUSE' }
    | { type: 'RESET'; text: string; stats?: TypingStats }

export type TypistContextValues = {
    editorState: TypistEditorState
    isLoading?: boolean
    dispatch: Dispatch<EditorAction>
}
