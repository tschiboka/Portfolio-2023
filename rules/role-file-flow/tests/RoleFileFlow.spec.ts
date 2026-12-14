import { Rules } from '../RoleFileFlow.rules'
import { ruleTester, typescriptRuleTester } from '../../config'

ruleTester.run('role-file-flow', Rules.Eslint.RoleFileFlow9, {
    valid: [
        {
            name: 'should accept imports then the component',
            filename: 'src/app/Blog/Blog.tsx',
            code: "import { x } from './x'\n\nexport const Blog = () => null",
        },
        {
            name: 'should accept a comment above the body, which is no statement',
            filename: 'src/app/Blog/Blog.tsx',
            code: '/** The blog screen. */\nexport const Blog = () => null',
        },
        {
            name: 'should accept a re-export after the role',
            filename: 'src/app/Blog/Blog.tsx',
            code: "import { x } from './x'\n\nexport const Blog = () => null\n\nexport { x }",
        },
        {
            name: 'should accept a default export after the role',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'export const Blog = () => null\n\nexport default Blog',
        },
        {
            name: 'should accept a function declaration as the body',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'export function Blog() {\n    return null\n}',
        },
        {
            name: 'should accept helpers above a grouped role, which the table leaves alone',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: 'const getA = () => 1\n\nexport const BlogUtils = { getA }',
        },
        {
            name: 'should accept a helper above a folder-named module, which is no component',
            filename: 'common/utils/Arrays/Arrays.ts',
            code: 'const generate = () => 1\n\nexport const Arrays = { generate }',
        },
        {
            name: 'should accept helpers above a queries group',
            filename: 'src/app/Blog/Blog.queries.ts',
            code: 'const useGet = () => 1\n\nexport const BlogQueries = { useGet }',
        },
        {
            name: 'should accept helpers above a compound test role',
            filename: 'src/app/Blog/Blog.spec.utils.ts',
            code: 'const getA = () => 1\n\nexport const BlogTestUtils = { getA }',
        },
        {
            name: 'should accept a config, which groups the values it names',
            filename: 'src/app/Blog/Blog.config.ts',
            code: 'const title = 1\n\nexport const BlogConfig = { title }',
        },
        {
            name: 'should accept a file whose stem names no role',
            filename: 'src/main.ts',
            code: 'const anything = 1',
        },
        {
            name: 'should accept a role file that declares no role, which is another rule',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'export const other = () => null',
        },
    ],
    invalid: [
        {
            name: 'should throw for a helper above the component',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'const getCellStyle = () => ({})\n\nexport const Blog = () => null',
            errors: [{ messageId: 'above' }],
        },
        {
            name: 'should throw for a helper below the component, where only exports may follow',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'export const Blog = () => null\n\nconst getCellStyle = () => ({})',
            errors: [{ messageId: 'below' }],
        },
        {
            name: 'should throw for an import that arrives after the body',
            filename: 'src/app/Blog/Blog.tsx',
            code: "export const Blog = () => null\n\nimport { x } from './x'",
            errors: [{ messageId: 'below' }],
        },
        {
            name: 'should throw for statements on both sides of the role',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'const wrapItems = []\n\nexport const Blog = () => null\n\nconst getCellStyle = () => ({})',
            errors: [{ messageId: 'above' }, { messageId: 'below' }],
        },
        {
            name: 'should throw for a second component above the role',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'const Card = () => <div />\n\nexport const Blog = () => null',
            errors: [{ messageId: 'above' }],
        },
        {
            name: 'should throw for a data literal above the role',
            filename: 'src/app/Blog/Blog.tsx',
            code: "const wrapItems = ['React']\n\nexport const Blog = () => null",
            errors: [{ messageId: 'above' }],
        },
        {
            name: 'should throw for a helper above a governed server role',
            filename: 'src/app/Blog/Blog.service.ts',
            code: 'const getUsers = () => 1\n\nexport const BlogService = () => null',
            errors: [{ messageId: 'above' }],
        },
    ],
})

typescriptRuleTester.run('role-file-flow with types', Rules.Eslint.RoleFileFlow9, {
    valid: [
        {
            name: 'should accept the props type before an annotated component',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'type BlogProps = { path: string }\n\nexport const Blog = ({ path }: BlogProps) => path',
        },
        {
            name: 'should accept an enumerated value as the body of its own role',
            filename: 'src/app/Blog/Blog.constants.ts',
            code: 'export const BlogConstants: Record<string, string> = {}',
        },
    ],
    invalid: [
        {
            name: 'should throw for a type that is no props type above a component',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'type Wrapper = { path: string }\n\nexport const Blog = () => null',
            errors: [{ messageId: 'above' }],
        },
        {
            name: 'should throw for a helper between the props type and the body',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'type BlogProps = { path: string }\n\nconst getCellStyle = () => ({})\n\nexport const Blog = ({ path }: BlogProps) => path',
            errors: [{ messageId: 'above' }],
        },
        {
            name: 'should throw for a props type above a role that is no component',
            filename: 'src/app/Blog/Blog.constants.ts',
            code: 'type BlogProps = {}\n\nexport const BlogConstants = {}',
            errors: [{ messageId: 'above' }],
        },
    ],
})
