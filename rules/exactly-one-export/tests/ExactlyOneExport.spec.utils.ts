import { getMessageFor } from '../ExactlyOneExport.rules.js'

const buildRoleFile = (role: string, extension = 'ts') => `/a/Feature/Blog.${role}.${extension}`

/**
 * Shared wiring for the rule's spec: the message a report must carry, and a path
 * whose role segment is the one under test.
 *
 * @example
 * ExactlyOneExportTestUtils.buildRoleFile('utils') // '/a/Feature/Blog.utils.ts'
 */
export const ExactlyOneExportTestUtils = { getMessageFor, buildRoleFile }
