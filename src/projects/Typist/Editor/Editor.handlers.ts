/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { EditorUtils } from './Editor.utils'

/**
 * The editor's keydown handlers, each built against one state so a render's listener closes over it.
 */
export const EditorHandlers = { create: EditorUtils.create }
