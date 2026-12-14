import { resolve } from 'node:path'
import { ErrorMessage } from '../MatchingSpec.rules'

/** The message a report must carry, naming the spec the file is expected to have. */
const getMessageFor = (specName: string) => [ErrorMessage, `Expected ${specName}.`].join(' ')

/** A real path, so the rule's existence check runs against this repository. */
const resolveInRepo = (relative: string) => resolve(relative)

/** A valid case, naming the file the rule must accept. */
const buildCase = (relative: string) => ({
    name: `should not throw for ${relative}`,
    code: 'export const x = 1',
    filename: resolveInRepo(relative),
})

/**
 * Shared wiring for the rule's spec: the message a report must carry, a path inside this
 * repository, and a valid case naming the file the rule must accept.
 *
 * @example
 * MatchingSpecTestUtils.buildCase('src/app/Admin/Admin.tsx')
 */
export const MatchingSpecTestUtils = { buildCase, resolveInRepo, getMessageFor }
