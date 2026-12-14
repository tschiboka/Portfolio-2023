import { ContextBuilder, Functions } from '@common-utils'
import { TypistDefaults } from './Typist.defaults'
import type { TypistContextValues } from './Typist.types'

/**
 * The editor's state, the dispatch that replaces it, and whether the round is still posting.
 *
 * @default the idle editor, a no-op dispatch, and nothing loading
 */
export const TypistContext = ContextBuilder.CreateContext<TypistContextValues>('Typist', {
    editorState: TypistDefaults.initialState,
    dispatch: Functions.noop,
    isLoading: false,
})
