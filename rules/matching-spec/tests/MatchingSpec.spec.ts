import { MatchingSpecTestUtils } from './MatchingSpec.spec.utils'
import { Rules } from '../MatchingSpec.rules'
import { ruleTester } from '../../config'

const { buildCase, resolveInRepo, getMessageFor } = MatchingSpecTestUtils

ruleTester.run('matching-spec', Rules.Eslint.MatchingSpec9, {
    valid: [
        // A primary file with its feature spec, and role files whose specs exist beside them.
        buildCase('src/app/Admin/Admin.tsx'),
        buildCase('src/app/Categories/Categories.transformers.ts'),
        buildCase('src/app/Categories/Categories.options.ts'),
        buildCase('src/app/Categories/Categories.handlers.ts'),
        // Roles §1.3 marks as indirect or behaviour-free, and a file inside `tests/`.
        buildCase('src/app/Admin/Admin.types.ts'),
        buildCase('src/app/Admin/Admin.queries.ts'),
        buildCase('src/app/Home/tests/Home.harness.ts'),
        // A barrel binds nothing of its own, so it answers for nothing.
        buildCase('src/shared/components/Nav/components/index.ts'),
        // A component in a `components/` folder, covered by the spec of the folder that owns it.
        buildCase('src/app/Categories/components/Icons.tsx'),
        // A role that carries no behaviour, inside a `components/` folder: nothing to cover.
        buildCase('src/projects/WordDuelArena/Session/SessionHeader/components/Avatar.types.ts'),
    ],
    invalid: [
        {
            name: 'should throw for a primary file with no feature spec',
            code: 'export const x = 1',
            filename: resolveInRepo('src/app/Nothing/Nothing.tsx'),
            errors: [{ message: getMessageFor('Nothing.spec.tsx') }],
        },
        {
            name: 'should throw for a component whose owning folder has no spec',
            code: 'export const x = 1',
            filename: resolveInRepo('src/app/Nothing/components/NothingBadge.tsx'),
            errors: [{ message: getMessageFor('Nothing.spec.tsx') }],
        },
        {
            name: 'should throw for a tested role inside a components folder, naming itself',
            code: 'export const x = 1',
            filename: resolveInRepo('src/app/Nothing/components/NothingBadge.utils.ts'),
            errors: [{ message: getMessageFor('NothingBadge.utils.spec.ts') }],
        },
        {
            name: 'should throw for a tested role with no role spec',
            code: 'export const x = 1',
            filename: resolveInRepo('src/app/Nothing/Nothing.utils.ts'),
            errors: [{ message: getMessageFor('Nothing.utils.spec.ts') }],
        },
        {
            name: 'should throw for a tested role whose spec is named for another role',
            code: 'export const x = 1',
            filename: resolveInRepo('src/app/Admin/Admin.schema.ts'),
            errors: [{ message: getMessageFor('Admin.schema.spec.ts') }],
        },
    ],
})
