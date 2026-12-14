import { getMessageFor } from '../RoleExportName.utils.js'
import { RoleExportTokenMap } from '../../constants.js'

const getFileName = (role: string, stem = 'Blog', extension = 'ts') =>
    `${stem}.${role}.${extension}`

const buildRoleFile = (role: string, stem = 'Blog', extension = 'ts') =>
    `/a/Feature/${getFileName(role, stem, extension)}`

const getExpectedName = (role: string, stem = 'Blog') =>
    stem +
    role
        .split('.')
        .map((segment) => RoleExportTokenMap[segment])
        .join('')

/** One case per role the map carries, but not `spec`, which names nothing on its own. */
const roleCases = Object.entries(RoleExportTokenMap)
    .filter(([role]) => role !== 'spec')
    .map(([role]) => ({
        role,
        filename: buildRoleFile(role),
        expected: getExpectedName(role),
    }))

/**
 * Shared wiring for the rule's spec: the message a report must carry, a path whose
 * role segment is the one under test, and the name that role expects.
 *
 * @example
 * RoleExportNameTestUtils.getExpectedName('utils') // 'BlogUtils'
 */
export const RoleExportNameTestUtils = {
    getMessageFor,
    buildRoleFile,
    getFileName,
    getExpectedName,
    roleCases,
}
