import { ExactlyOneExportTestUtils } from './ExactlyOneExport.spec.utils'
import { Rules } from '../ExactlyOneExport.rules'
import { SingleExportRoles } from '../../constants'
import { ruleTester, typescriptRuleTester } from '../../config'

const { getMessageFor, buildRoleFile } = ExactlyOneExportTestUtils

ruleTester.run('exactly-one-export', Rules.Eslint.ExactlyOneExport9, {
    valid: [
        ...SingleExportRoles.map((role) => ({
            name: `should not throw for a ${role} file exporting one declaration`,
            code: 'export const Blog = 1',
            filename: buildRoleFile(role),
        })),
        {
            name: 'should not throw for a role file exporting one function',
            code: 'export function format() {}',
            filename: buildRoleFile('transformers'),
        },
        {
            name: 'should not throw for a role file exporting one specifier',
            code: 'const Blog = 1\nexport { Blog }',
            filename: buildRoleFile('selectors'),
        },
        {
            name: 'should not throw for a role file exporting one default',
            code: 'export default {}',
            filename: buildRoleFile('controller'),
        },
        {
            name: 'should not throw for a role file re-exporting one namespace',
            code: "export * as Blog from './Blog.utils'",
            filename: buildRoleFile('mocks'),
        },
        {
            name: 'should not throw for a .tsx role file, which the extension does not change',
            code: 'export const Blog = () => null',
            filename: buildRoleFile('provider', 'tsx'),
        },
        {
            name: 'should not throw for a spec helper, whose role segment is still utils',
            code: 'export const BlogTestUtils = 1',
            filename: '/a/Feature/Blog.spec.utils.ts',
        },
        {
            name: 'should not throw for a role outside the list',
            code: 'export const Blog = 1\nexport const BlogProps = {}',
            filename: buildRoleFile('types'),
        },
        {
            name: 'should not throw for a barrel, which names no role',
            code: "export * from './Blog'\nexport * from './SubFeature'",
            filename: '/a/Feature/index.ts',
        },
        {
            name: 'should not throw for a bare component exporting only itself',
            code: 'export const Blog = 1',
            filename: '/a/Feature/Blog.tsx',
        },
        {
            name: 'should not throw for a bare file whose own name spells a role and names no subject',
            code: 'export const a = 1\nexport const b = 2',
            filename: '/a/src/routes.tsx',
        },
        {
            name: 'should not throw for a bag of functions, which names no subject of its own',
            code: 'export const isDefined = () => true\nexport const isNull = () => false',
            filename: '/a/common/utils/Predicate/Predicate.ts',
        },
        {
            name: 'should not throw for a spec, whose role is spec rather than the file it covers',
            code: 'export const a = 1\nexport const b = 2',
            filename: '/a/Feature/Blog.utils.spec.ts',
        },
    ],
    invalid: [
        ...SingleExportRoles.map((role) => ({
            name: `should throw for a ${role} file exporting two declarations`,
            code: 'export const a = 1\nexport const b = 2',
            filename: buildRoleFile(role),
            errors: [{ message: getMessageFor(role, 2) }],
        })),
        {
            name: 'should throw for two bindings in one declaration',
            code: 'export const a = 1, b = 2',
            filename: buildRoleFile('columns'),
            errors: [{ message: getMessageFor('columns', 2) }],
        },
        {
            name: 'should throw for two specifiers in one export statement',
            code: 'const a = 1\nconst b = 2\nexport { a, b }',
            filename: buildRoleFile('selectors'),
            errors: [{ message: getMessageFor('selectors', 2) }],
        },
        {
            name: 'should throw for a value beside a default export',
            code: 'export const a = 1\nexport default {}',
            filename: buildRoleFile('controller'),
            errors: [{ message: getMessageFor('controller', 2) }],
        },
        {
            name: 'should throw for a role file exporting nothing',
            code: 'const Blog = 1',
            filename: buildRoleFile('utils'),
            errors: [{ message: getMessageFor('utils', 0) }],
        },
        {
            name: 'should throw for an empty export statement',
            code: 'export {}',
            filename: buildRoleFile('utils'),
            errors: [{ message: getMessageFor('utils', 0) }],
        },
        {
            name: 'should throw for a re-export that names nothing',
            code: "export * from './Blog.utils'",
            filename: buildRoleFile('utils'),
            errors: [{ message: getMessageFor('utils', 0) }],
        },
        {
            name: 'should throw for a .tsx role file exporting two components',
            code: 'export const a = () => null\nexport const b = () => null',
            filename: buildRoleFile('provider', 'tsx'),
            errors: [{ message: getMessageFor('provider', 2) }],
        },
        {
            name: 'should throw for a primary exporting a helper beside itself',
            code: 'export const RequestBuilder = 1\nexport const getHandlerUrl = () => ""',
            filename: '/a/Feature/RequestBuilder.ts',
            errors: [{ message: getMessageFor('RequestBuilder', 2) }],
        },
        {
            name: 'should throw for a primary exporting its props type beside itself',
            code: 'export const Blog = 1\nexport const BlogProps = {}',
            filename: '/a/Feature/Blog.tsx',
            errors: [{ message: getMessageFor('Blog', 2) }],
        },
        {
            name: 'should throw for a displayed code sample exporting seven',
            code: 'export const a = 1\nexport const b = 2\nexport const c = 3\nexport const d = 4\nexport const e = 5\nexport const f = 6\nexport const g = 7',
            filename: buildRoleFile('code'),
            errors: [{ message: getMessageFor('code', 7) }],
        },
    ],
})

typescriptRuleTester.run('exactly-one-export with types', Rules.Eslint.ExactlyOneExport9, {
    valid: [
        {
            name: 'should not throw for a role file exporting one type',
            code: 'export type Blog = { id: string }',
            filename: buildRoleFile('types'),
        },
    ],
    invalid: [
        {
            name: 'should throw for a primary exporting a type beside the subject it names',
            code: "export const Format = {}\nexport type { FormatKey } from './Format.types'",
            filename: '/a/Feature/Format.ts',
            errors: [{ message: getMessageFor('Format', 2) }],
        },
    ],
})
